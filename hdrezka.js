/* HDRezka for Lampa 1.2.0. Ready for static hosting on GitHub Pages.
   The optional Python server can still supply its own default URL. */
(function () {
    'use strict';
    if (window.hdrezkaLampaReady) return;
    window.hdrezkaLampaReady = true;

    var bridge = '';
    var site = 'https://hdrezka.ag';
    var L = window.Lampa;
    var storageKey = 'hdrezka_server_url';
    var icon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">' +
        '<rect x="2" y="4" width="20" height="16" rx="4"/>' +
        '<path d="M10 9v6l5-3z" fill="currentColor" stroke-linejoin="round"/></svg>';

    function normalize(value) {
        var url = String(value || '').trim().replace(/\/+$/, '').replace(/\/hdrezka\.js$/i, '');
        if (!url) return '';
        if (!/^https?:\/\//i.test(url)) url = 'http://' + url;
        var match = /^https?:\/\/([a-z0-9.-]+)(?::([0-9]{1,5}))?((?:\/[a-z0-9_.-]+)*)$/i.exec(url);
        if (!match || (match[2] && (+match[2] < 1 || +match[2] > 65535)) ||
            /(?:^|\/)\.{1,2}(?:\/|$)/.test(match[3])) return null;
        return url;
    }

    function serverUrl() {
        return normalize(L.Storage.get(storageKey, '')) || bridge;
    }

    function editServer(done, cancel) {
        L.Input.edit({
            title: 'Адрес сервера HDRezka', value: serverUrl(), free: true,
            nosave: true, confirmOnly: true, onCancel: cancel
        }, function (value) {
            var url = normalize(value);
            if (url === null) {
                L.Noty.show('Проверьте адрес сервера. Пример: http://192.168.1.25:9127');
                return cancel();
            }
            if ((url || bridge) !== serverUrl()) rememberDevice(null, null);
            L.Storage.set(storageKey, url);
            done();
        });
    }

    // Only the short-lived local player key belongs here. Keep it out of
    // Lampa.Storage (which may sync) and the request event/logging system.
    var deviceKey = 'hdrezka_player_v2';
    var device = null;
    try { device = JSON.parse(window.sessionStorage.getItem(deviceKey)); } catch (ignore) {}

    function keyForServer() {
        return device && device.url === serverUrl() ? device.key : '';
    }

    function rememberDevice(url, key) {
        device = key ? {url: url, key: key} : null;
        try {
            if (device) window.sessionStorage.setItem(deviceKey, JSON.stringify(device));
            else window.sessionStorage.removeItem(deviceKey);
        } catch (ignore) {}
    }

    function privateRequest(path, body, ok, fail) {
        var url = serverUrl();
        var key = keyForServer();
        var xhr = new XMLHttpRequest();
        var call = {clear: function () { xhr.abort(); }};
        try {
            xhr.open(body ? 'POST' : 'GET', url + '/api/' + path, true);
            xhr.timeout = 45000;
            if (key && path !== 'pair') xhr.setRequestHeader('Authorization', 'Bearer ' + key);
            if (body) xhr.setRequestHeader('Content-Type', 'application/json');
            xhr.ontimeout = xhr.onerror = function () { fail('bridge'); };
            xhr.onload = function () {
                if (url !== serverUrl() || key !== keyForServer()) return fail('changed');
                var data;
                try { data = JSON.parse(xhr.responseText); } catch (e) { return fail('bridge'); }
                if (!data || xhr.status !== 200) return fail(data && data.error || 'bridge');
                if (data.error === 'expired') rememberDevice(null, null);
                if (data.error) return fail(data.error);
                ok(data);
            };
            xhr.send(body ? JSON.stringify(body) : null);
        } catch (e) { fail('bridge'); }
        return call;
    }

    var voiceKey = 'hdrezka_voice_name';
    function preferredVoice() {
        return String(L.Storage.get(voiceKey, '') || '').trim();
    }

    function settings() {
        if (!L.SettingsApi || !L.SettingsApi.addComponent || !L.SettingsApi.addParam || !L.Input) return;
        var labels = {};
        var pending = false;
        L.SettingsApi.addComponent({component: 'hdrezka', name: 'HDRezka', icon: icon});

        function refresh() {
            if (labels[storageKey]) labels[storageKey].text(serverUrl() || 'Не задан • просмотр в браузере');
            if (labels.hdrezka_account) labels.hdrezka_account.text(
                pending ? 'Проверка…' : keyForServer() ? 'Устройство подключено' : 'Гостевой режим');
            if (labels[voiceKey]) labels[voiceKey].text(preferredVoice() || 'Без предпочтений');
        }

        function option(key, name, description, enter) {
            L.SettingsApi.addParam({
                component: 'hdrezka', param: {name: key, type: 'button'},
                field: {name: name, description: description},
                onRender: function (item) {
                    labels[key] = $('<div class="settings-param__value"></div>').appendTo(item);
                    refresh();
                    item.on('hover:enter', function () { if (!pending) enter(); });
                }
            });
        }

        function back() {
            L.Controller.toggle('settings_component');
            refresh();
        }

        function action(path, body, success) {
            pending = true;
            refresh();
            function complete() {
                pending = false;
                refresh();
                return L.Controller.enabled().name === 'settings_component' &&
                    labels.hdrezka_account && document.body.contains(labels.hdrezka_account[0]);
            }
            privateRequest(path, body, function (data) {
                if (path === 'pair' && data.key) rememberDevice(serverUrl(), data.key);
                if (path === 'logout') rememberDevice(null, null);
                if (complete()) success(data);
            }, function (code) {
                var messages = {
                    bad_code: 'Неверный код. Проверьте цифры в окне сервера.',
                    no_code: 'Нет действующего кода. Выполните login или pair в окне сервера.',
                    expired: 'Сеанс завершён. Выполните login или pair в окне сервера.',
                    missing: 'Обновите сервер HDRezka до версии 1.2.',
                    changed: 'Настройки подключения изменились.'
                };
                if (complete()) L.Noty.show(messages[code] || 'Нет связи с сервером HDRezka');
            });
        }

        function pair() {
            back();
            L.Input.edit({
                title: '8 цифр из окна сервера • команда login', value: '', free: true,
                nosave: true, password: true, nomic: true, confirmOnly: true, onCancel: back
            }, function (value) {
                back();
                var code = String(value || '').trim();
                if (!/^[0-9]{8}$/.test(code)) return L.Noty.show('Введите 8 цифр из окна сервера');
                action('pair', {code: code}, function (data) {
                    L.Noty.show(data.key ? 'Аккаунт подключён' : 'Вход не подтверждён');
                });
            });
        }

        function account() {
            if (!serverUrl()) return editServer(refresh, refresh);
            action('account', null, function (data) {
                var signed = data.signed_in === true && !!keyForServer();
                var items = [];
                if (!signed) items.push({
                    title: 'Войти по коду', subtitle: 'В окне сервера введите login и войдите в HDRezka', run: pair
                });
                items.push({
                    title: 'Статус подписки', subtitle: 'Проверить на сайте HDRezka в браузере',
                    run: function () { back(); website('', '/'); }
                });
                if (signed) items.push({
                    title: 'Выйти из аккаунта', subtitle: 'Завершить сеанс на этом сервере',
                    run: function () {
                        back();
                        action('logout', {}, function () { L.Noty.show('Сеанс завершён'); });
                    }
                });
                menu(signed ? 'HDRezka • Аккаунт подключён' : 'HDRezka • Гостевой режим', items, back);
            });
        }

        option(storageKey, 'Адрес сервера', 'Введите адрес своего сервера HDRezka с портом.',
            function () { editServer(refresh, refresh); });
        option('hdrezka_account', 'Аккаунт', 'Проверить подключение, войти по коду или выйти.', account);
        option(voiceKey, 'Предпочитаемая озвучка', 'Первое совпадение будет выделено в списке. Для сброса очистите поле.',
            function () {
                L.Input.edit({title: 'Название озвучки', value: preferredVoice(), free: true,
                    nosave: true, confirmOnly: true, onCancel: refresh}, function (value) {
                    L.Storage.set(voiceKey, String(value || '').trim().slice(0, 100));
                    refresh();
                });
            });
    }

    // Select and the player use HTML templates for labels.
    function escapeText(text) {
        return String(text || '').replace(/&/g, '&amp;').replace(/</g, '&lt;')
            .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }

    function website(query, path) {
        var url = site + (path || '/search/?do=search&subaction=search&q=' + encodeURIComponent(query));
        if (L.Platform.is('android') && L.Android && L.Android.openBrowser &&
            window.AndroidJS && window.AndroidJS.openBrowser) {
            L.Android.openBrowser(url);
        } else {
            var tab = window.open(url, '_blank');
            if (tab) tab.opener = null;
            else L.Noty.show('Разрешите открывать ссылки в браузере');
        }
    }

    function request(route, params, ok, fail) {
        var query = Object.keys(params).map(function (key) {
            return key + '=' + encodeURIComponent(params[key]);
        }).join('&');
        if (keyForServer()) return privateRequest(route + '?' + query, null, ok, fail);
        var net = new L.Reguest();
        net.timeout(45000);
        net.native(serverUrl() + '/api/' + route + '?' + query, function (data) {
            if (typeof data === 'string') {
                try { data = JSON.parse(data); } catch (e) { return fail('bridge'); }
            }
            if (!data || data.error) return fail(data && data.error || 'bridge');
            ok(data);
        }, function () { fail('bridge'); }, false, {dataType: 'json'});
        return net;
    }

    function menu(title, items, back) {
        L.Select.show({
            title: title, items: items, onBack: back,
            onSelect: function (item) { item.run(); }
        });
    }

    function watch(movie, context) {
        var name = movie.title || movie.name || movie.original_title || movie.original_name || '';
        var original = movie.original_title || movie.original_name || name;
        var year = String(movie.release_date || movie.first_air_date || '').slice(0, 4);
        var query = name;
        var errors = {
            bridge: 'Нет связи с локальным сервером',
            verify: 'HDRezka требует проверки в браузере',
            login: 'Требуется вход • Настройки → HDRezka → Аккаунт',
            expired: 'Сеанс завершён • Войдите снова в настройках HDRezka',
            changed: 'Сервер изменился • Откройте карточку заново',
            unavailable: 'Нет доступного видео для этого варианта',
            network: 'HDRezka не отвечает или ограничивает доступ',
            format: 'Не удалось прочитать ответ HDRezka',
            invalid: 'Проверьте название и параметры серии'
        };

        function exit() {
            if (context.onBack) context.onBack();
            else L.Controller.toggle('content');
        }

        function openSite(path) {
            return {
                title: 'Открыть на HDRezka', subtitle: 'В браузере',
                run: function () { L.Controller.toggle('content'); website(query, path); }
            };
        }

        function configure() {
            L.Controller.toggle('content');
            editServer(start, serverUrl() ? exit : start);
        }

        function failure(code, path, retry, back) {
            var items = [openSite(path), {title: 'Повторить', run: retry}];
            if (code === 'bridge' && L.Input && L.Input.edit) {
                items.push({title: 'Изменить адрес сервера', run: configure});
            }
            items.push({title: 'Назад', run: back});
            menu(errors[code] || errors.format, items, back);
        }

        function load(route, params, label, ok, back) {
            var canceled = false;
            var net;
            L.Modal.open({
                title: 'HDRezka', size: 'small',
                html: $('<div></div>').text(label + '…'),
                onBack: function () {
                    canceled = true;
                    if (net) net.clear();
                    L.Modal.close();
                    back();
                }
            });
            net = request(route, params, function (data) {
                if (canceled) return;
                L.Modal.close();
                ok(data);
            }, function (code) {
                if (canceled) return;
                L.Modal.close();
                failure(code, params.path, function () { load(route, params, label, ok, back); }, back);
            });
        }

        function search(text) {
            query = text;
            load('search', {q: query}, 'Ищем «' + query + '»', function (data) {
                var results = data.items;
                if (!results.length && query === name && original !== name) return search(original);
                results.sort(function (a, b) {
                    function rank(row) {
                        return (row.year && row.year === year ? 2 : 0) +
                            (row.title.toLowerCase() === query.toLowerCase() ? 1 : 0);
                    }
                    return rank(b) - rank(a);
                });

                function showResults() {
                    var items = results.map(function (row) {
                        var kind = {'films':'Фильм', 'series':'Сериал', 'cartoons':'Мультфильм',
                            'animation':'Аниме'}[row.path.split('/')[1]] || '';
                        return {
                            title: escapeText(row.title), subtitle: [kind, row.year].filter(Boolean).join(' • '),
                            run: function () { info(row, showResults); }
                        };
                    });
                    if (original && original !== query) {
                        items.push({title: 'По оригинальному названию', subtitle: escapeText(original),
                            run: function () { search(original); }});
                    }
                    if (L.Input && L.Input.edit) items.push({
                        title: 'Изменить запрос',
                        run: function () {
                            L.Controller.toggle('content');
                            L.Input.edit({title: 'Поиск HDRezka', value: query, free: true,
                                nosave: true, confirmOnly: true, onCancel: showResults}, function (value) {
                                if (value && value.trim()) search(value.trim());
                                else showResults();
                            });
                        }
                    });
                    items.push(openSite());
                    menu(results.length ? 'HDRezka • ' + query : 'Ничего не найдено • ' + query, items, exit);
                }
                showResults();
            }, exit);
        }

        function info(row, back) {
            load('info', {path: row.path}, 'Получаем озвучки', function (data) {
                function chooseVoice(voice, previous) {
                    var params = {path: row.path, voice: voice.id};
                    if (!data.series) return stream(row, params, null, previous);
                    load('episodes', params, 'Получаем список серий', function (res) {
                        function seasons() {
                            var items = res.seasons.map(function (season) {
                                return {
                                    title: 'Сезон ' + season.id, subtitle: 'Серий: ' + season.episodes.length,
                                    selected: season.id === context.season,
                                    run: function () { episodes(season, seasons); }
                                };
                            });
                            menu('HDRezka • Сезон', items, previous);
                        }
                        function episodes(season, parent) {
                            function list() {
                                var items = season.episodes.map(function (id) {
                                    return {
                                        title: 'Серия ' + id,
                                        selected: season.id === context.season && id === context.episode,
                                        run: function () {
                                            stream(row, {path: row.path, voice: voice.id, season: season.id,
                                                episode: id}, season, list);
                                        }
                                    };
                                });
                                menu('Сезон ' + season.id + ' • ' + voice.title, items, parent);
                            }
                            list();
                        }
                        if (res.seasons.length === 1) episodes(res.seasons[0], previous);
                        else seasons();
                    }, previous);
                }
                function voices() {
                    var wanted = preferredVoice().toLowerCase();
                    var selected = false;
                    menu('HDRezka • Озвучка', data.voices.map(function (voice) {
                        var match = !selected && !!wanted && voice.title.toLowerCase().indexOf(wanted) !== -1;
                        if (match) selected = true;
                        return {
                            title: escapeText(voice.title), selected: match,
                            subtitle: voice.premium ? 'Premium • Доступ проверяет HDRezka' : '',
                            run: function () { chooseVoice(voice, voices); }
                        };
                    }), back);
                }
                if (data.voices.length === 1 && !data.voices[0].premium) chooseVoice(data.voices[0], back);
                else voices();
            }, back);
        }

        function stream(row, params, season, back) {
            load('stream', params, 'Получаем видео', function (video) {
                function apply(cell, data) {
                    var levels = Object.keys(data.quality).sort(function (a, b) {
                        return parseInt(b, 10) - parseInt(a, 10);
                    });
                    cell.url = data.quality[levels[0]];
                    cell.quality = data.quality;
                    cell.subtitles = data.subtitles.map(function (sub) {
                        return {label: escapeText(sub.label), url: sub.url};
                    });
                }

                function entry(id) {
                    var hash = season ? [season.id, id, original].join('') : original;
                    var cell = {title: escapeText(row.title), card: movie};
                    if (season) {
                        cell.season = season.id;
                        cell.episode = id;
                        cell.title += ' • Сезон ' + season.id + ' • Серия ' + id;
                    }
                    if (L.Timeline && L.Timeline.view) {
                        var link = L.Timeline.link && L.Timeline.link(movie, cell.season, cell.episode);
                        cell.timeline = L.Timeline.view(L.Utils.hash(hash), link);
                    }
                    if (!season || id === params.episode) apply(cell, video);
                    else cell.url = function (done) {
                        var next = {path: row.path, voice: params.voice, season: season.id, episode: id};
                        var current = L.Player.playdata && L.Player.playdata();
                        function stale() {
                            return (L.Player.opened && !L.Player.opened()) ||
                                (current && L.Player.playdata() !== current);
                        }
                        request('stream', next, function (data) {
                            if (stale()) return;
                            apply(cell, data);
                            done();
                        }, function (code) {
                            if (stale()) return;
                            // Lampa releases the playlist loading lock when the player closes.
                            if (L.Player.close) L.Player.close();
                            failure(code, row.path, function () { stream(row, next, season, back); }, back);
                        });
                    };
                    return cell;
                }

                var playlist = season ? season.episodes.map(entry) : [entry()];
                var first = season ? playlist[season.episodes.indexOf(params.episode)] : playlist[0];
                L.Controller.toggle('content');
                if (movie.id && L.Favorite && L.Favorite.add) L.Favorite.add('history', movie, 100);
                L.Player.play(first);
                if (L.Player.playlist) L.Player.playlist(playlist);
            }, back);
        }

        function start() {
            if (serverUrl()) return search(query);
            if (!L.Input || !L.Input.edit) return openSite().run();
            menu('HDRezka • ' + query, [
                openSite(),
                {title: 'Подключить сервер', subtitle: 'Для просмотра в плеере Lampa', run: configure}
            ], exit);
        }
        start();
    }

    function init() {
        settings();
        L.Listener.follow('full', function (event) {
            if (event.type !== 'complite' || !event.data || !event.data.movie) return;
            var root = event.body ? $(event.body) : $(event.object.activity.render());
            if (root.find('.view--hdrezka').length) return;
            var button = $('<div class="full-start__button selector view--hdrezka" data-subtitle="' +
                'Фильмы и сериалы онлайн">' + icon + '<span>HDRezka</span></div>');
            button.on('hover:enter', function (e, context) { watch(event.data.movie, context || {}); });
            var area = root.find('.buttons--container').first();
            var torrent = root.find('.view--torrent').first();
            if (area.length) area.prepend(button);
            else if (torrent.length) torrent.after(button);
            else root.find('.full-start-new__buttons, .full-start__buttons').first().prepend(button);
        });
    }

    if (window.appready) init();
    else L.Listener.follow('app', function (e) { if (e.type === 'ready') init(); });
})();
