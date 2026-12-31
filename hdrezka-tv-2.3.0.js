/* HDRezka TV 2.3.0 • Lampa, Android TV */
(() => {
  // node_modules/tldts-core/dist/es6/src/domain.js
  function shareSameDomainSuffix(hostname, vhost) {
    return hostname.endsWith(vhost) ? hostname.length === vhost.length || hostname[hostname.length - vhost.length - 1] === "." : !1;
  }
  function extractDomainWithSuffix(hostname, publicSuffix) {
    let publicSuffixIndex = hostname.length - publicSuffix.length - 2, lastDotBeforeSuffixIndex = hostname.lastIndexOf(".", publicSuffixIndex);
    return lastDotBeforeSuffixIndex === -1 ? hostname : hostname.slice(lastDotBeforeSuffixIndex + 1);
  }
  function getDomain(suffix, hostname, options) {
    if (options.validHosts !== null) {
      let validHosts = options.validHosts;
      for (let vhost of validHosts)
        if (
          /*@__INLINE__*/
          shareSameDomainSuffix(hostname, vhost)
        )
          return vhost;
    }
    let numberOfLeadingDots = 0;
    if (hostname.startsWith("."))
      for (; numberOfLeadingDots < hostname.length && hostname[numberOfLeadingDots] === "."; )
        numberOfLeadingDots += 1;
    return suffix.length === hostname.length - numberOfLeadingDots ? null : (
      /*@__INLINE__*/
      extractDomainWithSuffix(hostname, suffix)
    );
  }

  // node_modules/tldts-core/dist/es6/src/domain-without-suffix.js
  function getDomainWithoutSuffix(domain, suffix) {
    return domain.slice(0, -suffix.length - 1);
  }

  // node_modules/tldts-core/dist/es6/src/extract-hostname.js
  var charCodeAt = String.prototype.charCodeAt, CONTROL_CHARS = /[\t\n\r]/g, HAS_CONTROL_CHAR = /[\t\n\r]/, FORBIDDEN_DOMAIN_CHAR = /[\x00-\x20#%/:<>?@[\\\]^|\x7f]/, extractedHostnameValidated = !1, extractedBracketedHost = !1;
  function isValidHostnameChar(code) {
    return code >= 97 && code <= 122 || // a-z
    code >= 48 && code <= 57 || // 0-9
    code > 127 || // non-ASCII (accepted, not punycode-checked)
    code >= 65 && code <= 90 || // A-Z (becomes valid once lowercased)
    code === 45 || // '-'
    code === 95;
  }
  function noHostname(url, urlIsValidHostname, validate2) {
    return HAS_CONTROL_CHAR.test(url) ? extractHostname(url.replace(CONTROL_CHARS, ""), urlIsValidHostname, validate2) : null;
  }
  function isSchemeChar(code) {
    return (code | 32) >= 97 && (code | 32) <= 122 || // [a-zA-Z] (fold letters only)
    code >= 48 && code <= 57 || // [0, 9]
    code === 46 || // '.'
    code === 45 || // '-'
    code === 43;
  }
  function decodeHostname(hostname) {
    let decoded;
    try {
      decoded = decodeURIComponent(hostname);
    } catch (_a) {
      return null;
    }
    if (FORBIDDEN_DOMAIN_CHAR.test(decoded))
      return null;
    let end = decoded.length;
    for (; end > 1 && charCodeAt.call(decoded, end - 1) === 46; )
      end -= 1;
    return decoded.slice(0, end).toLowerCase();
  }
  function isScheme(url, start, end) {
    let first = charCodeAt.call(url, start) | 32;
    if (start === end || first < 97 || first > 122)
      return !1;
    for (let i = start + 1; i < end; i += 1)
      if (!isSchemeChar(charCodeAt.call(url, i)))
        return !1;
    return !0;
  }
  function getSpecialScheme(url, schemeStart, colonIndex) {
    let length = colonIndex - schemeStart, c0 = charCodeAt.call(url, schemeStart) | 32;
    if (length === 2)
      return c0 === 119 && (charCodeAt.call(url, schemeStart + 1) | 32) === 115 ? 1 : 0;
    if (length === 3) {
      let c1 = charCodeAt.call(url, schemeStart + 1) | 32, c2 = charCodeAt.call(url, schemeStart + 2) | 32;
      return c0 === 119 && c1 === 115 && c2 === 115 || c0 === 102 && c1 === 116 && c2 === 112 ? 1 : 0;
    } else if (length === 4) {
      let c1 = charCodeAt.call(url, schemeStart + 1) | 32, c2 = charCodeAt.call(url, schemeStart + 2) | 32, c3 = charCodeAt.call(url, schemeStart + 3) | 32;
      return c0 === 104 && c1 === 116 && c2 === 116 && c3 === 112 ? 1 : c0 === 102 && c1 === 105 && c2 === 108 && c3 === 101 ? 2 : 0;
    } else if (length === 5)
      return c0 === 104 && (charCodeAt.call(url, schemeStart + 1) | 32) === 116 && (charCodeAt.call(url, schemeStart + 2) | 32) === 116 && (charCodeAt.call(url, schemeStart + 3) | 32) === 112 && (charCodeAt.call(url, schemeStart + 4) | 32) === 115 ? 1 : 0;
    return 0;
  }
  function extractHostname(url, urlIsValidHostname, validate2 = !1) {
    let start = 0, end = url.length, hasUpper = !1, failedValidation = !1, isSpecial = !0;
    if (extractedHostnameValidated = !1, extractedBracketedHost = !1, !urlIsValidHostname) {
      for (; start < url.length && charCodeAt.call(url, start) <= 32; )
        start += 1;
      if (charCodeAt.call(url, start + 4) === 58 && (charCodeAt.call(url, start) | 32) === 100 && (charCodeAt.call(url, start + 1) | 32) === 97 && (charCodeAt.call(url, start + 2) | 32) === 116 && (charCodeAt.call(url, start + 3) | 32) === 97 || charCodeAt.call(url, start + 10) === 58 && (charCodeAt.call(url, start) | 32) === 106 && (charCodeAt.call(url, start + 1) | 32) === 97 && (charCodeAt.call(url, start + 2) | 32) === 118 && (charCodeAt.call(url, start + 3) | 32) === 97 && (charCodeAt.call(url, start + 4) | 32) === 115 && (charCodeAt.call(url, start + 5) | 32) === 99 && (charCodeAt.call(url, start + 6) | 32) === 114 && (charCodeAt.call(url, start + 7) | 32) === 105 && (charCodeAt.call(url, start + 8) | 32) === 112 && (charCodeAt.call(url, start + 9) | 32) === 116)
        return null;
      for (; end > start + 1 && charCodeAt.call(url, end - 1) <= 32; )
        end -= 1;
      if ((charCodeAt.call(url, start) === 47 || charCodeAt.call(url, start) === 92) && (charCodeAt.call(url, start + 1) === 47 || charCodeAt.call(url, start + 1) === 92))
        for (start += 2; charCodeAt.call(url, start) === 47 || charCodeAt.call(url, start) === 92; )
          start += 1;
      else {
        let indexOfProtocol = charCodeAt.call(url, start + 4) === 115 ? start + 5 : start + 4;
        if ((charCodeAt.call(url, start) !== 104 || charCodeAt.call(url, start + 1) !== 116 || charCodeAt.call(url, start + 2) !== 116 || charCodeAt.call(url, start + 3) !== 112 || charCodeAt.call(url, indexOfProtocol) !== 58 || charCodeAt.call(url, indexOfProtocol + 1) !== 47) && (indexOfProtocol = url.indexOf(":/", start)), indexOfProtocol !== -1) {
          let special = getSpecialScheme(url, start, indexOfProtocol);
          if (special === 1)
            for (start = indexOfProtocol + 2; charCodeAt.call(url, start) === 47 || charCodeAt.call(url, start) === 92; )
              start += 1;
          else if (special === 2) {
            start = indexOfProtocol + 1;
            let slashes = 0;
            for (; (charCodeAt.call(url, start) === 47 || charCodeAt.call(url, start) === 92) && slashes < 2; )
              start += 1, slashes += 1;
            if (slashes < 2)
              return noHostname(url, urlIsValidHostname, validate2);
          } else if (!isScheme(url, start, start + 1))
            indexOfProtocol = -1;
          else {
            for (let i = start; i < indexOfProtocol; i += 1) {
              let code = charCodeAt.call(url, i);
              if (!isSchemeChar(code)) {
                if (code === 9 || code === 10 || code === 13)
                  return extractHostname(url.replace(CONTROL_CHARS, ""), urlIsValidHostname, validate2);
                if (code === 58 && getSpecialScheme(url, start, i) !== 1) {
                  for (let j = i; j < indexOfProtocol; j += 1) {
                    let c = charCodeAt.call(url, j);
                    if (c === 47 || c === 92 || c === 63 || c === 35) {
                      indexOfProtocol = -1;
                      break;
                    }
                  }
                  if (indexOfProtocol !== -1)
                    return noHostname(url, urlIsValidHostname, validate2);
                }
                indexOfProtocol = -1;
                break;
              }
            }
            if (indexOfProtocol !== -1)
              if (charCodeAt.call(url, indexOfProtocol + 2) === 47)
                isSpecial = !1, start = indexOfProtocol + 3;
              else
                return noHostname(url, urlIsValidHostname, validate2);
          }
        }
        if (indexOfProtocol === -1 && charCodeAt.call(url, start) !== 91) {
          let indexOfColon = -1;
          for (let i = start; i < end; i += 1) {
            let code = charCodeAt.call(url, i);
            if (code === 9 || code === 10 || code === 13)
              return extractHostname(url.replace(CONTROL_CHARS, ""), urlIsValidHostname, validate2);
            if (code === 58) {
              indexOfColon = i;
              break;
            }
            if (code === 47 || code === 92 || code === 63 || code === 35)
              break;
          }
          if (indexOfColon !== -1) {
            let special = getSpecialScheme(url, start, indexOfColon), hasIdentifier = !1;
            for (let i = special === 2 ? end : indexOfColon + 1; i < end; i += 1) {
              let code = charCodeAt.call(url, i);
              if (code === 47 || code === 92 || code === 63 || code === 35)
                break;
              if (code === 64) {
                hasIdentifier = !0;
                break;
              }
            }
            if (!hasIdentifier) {
              let allDigits = special === 0, i = indexOfColon + 1;
              for (; i < end; i += 1) {
                let code = charCodeAt.call(url, i);
                if (code === 47 || code === 92 || code === 63 || code === 35)
                  break;
                if (code < 48 || code > 57) {
                  allDigits = !1;
                  break;
                }
              }
              if (i === indexOfColon + 1 && (allDigits = !1), !allDigits)
                if (special === 0) {
                  let isBareIpv6 = !1;
                  for (let j = indexOfColon + 1; j < end; j += 1) {
                    let code = charCodeAt.call(url, j);
                    if (code === 47 || code === 92 || code === 63 || code === 35)
                      break;
                    if (code === 58) {
                      isBareIpv6 = !0;
                      break;
                    }
                  }
                  let next = charCodeAt.call(url, i);
                  if (!isBareIpv6 && (isScheme(url, start, indexOfColon) || i < end && next !== 47 && next !== 92 && next !== 63 && next !== 35))
                    return noHostname(url, urlIsValidHostname, validate2);
                } else if (start = indexOfColon + 1, special === 2) {
                  let slashes = 0;
                  for (; (charCodeAt.call(url, start) === 47 || charCodeAt.call(url, start) === 92) && slashes < 2; )
                    start += 1, slashes += 1;
                  if (slashes < 2)
                    return noHostname(url, urlIsValidHostname, validate2);
                } else
                  for (; charCodeAt.call(url, start) === 47 || charCodeAt.call(url, start) === 92; )
                    start += 1;
            }
          }
        }
      }
      let indexOfIdentifier = -1, indexOfPort = -1, indexOfFirstColon = -1, hasControl = !1, vValid = validate2, vLastDot = start - 1, vLastCode = -1;
      if (validate2 && start < end) {
        let c0 = charCodeAt.call(url, start);
        // Keep these parens: they scope /*@__INLINE__*/ for terser.
        // prettier-ignore
        (!/*@__INLINE__*/
        (isValidHostnameChar(c0) || c0 === 46 || c0 === 95) || c0 === 45) && (vValid = !1);
      }
      for (let i = start; i < end; i += 1) {
        let code = charCodeAt.call(url, i);
        if (code < 64)
          if (code === 47 || code === 35 || code === 63) {
            end = i;
            break;
          } else code === 58 ? (indexOfFirstColon === -1 && (indexOfFirstColon = i), indexOfPort = i) : code === 9 || code === 10 || code === 13 ? hasControl = !0 : validate2 && (code === 46 ? ((i - vLastDot > 64 || vLastCode === 46 || vLastCode === 45) && (vValid = !1), vLastDot = i) : (code < 48 || code > 57) && (code !== 45 || vLastCode === 46) && (vValid = !1));
        else if (isSpecial && code === 92) {
          end = i;
          break;
        } else code === 64 ? (indexOfIdentifier = i, indexOfFirstColon = -1) : code >= 65 && code <= 90 ? hasUpper = !0 : validate2 && !/*@__INLINE__*/
        isValidHostnameChar(code) && (vValid = !1);
        validate2 && (vLastCode = code);
      }
      if (hasControl)
        return extractHostname(url.replace(CONTROL_CHARS, ""), urlIsValidHostname, validate2);
      if (indexOfIdentifier !== -1 && indexOfIdentifier >= start && indexOfIdentifier < end && (start = indexOfIdentifier + 1), charCodeAt.call(url, start) === 91) {
        let closingBracket = url.indexOf("]", start);
        return closingBracket !== -1 && closingBracket < end && (closingBracket + 1 === end || charCodeAt.call(url, closingBracket + 1) === 58) ? (extractedBracketedHost = !0, url.slice(start + 1, closingBracket).toLowerCase()) : null;
      } else indexOfPort !== -1 && indexOfPort > start && indexOfPort < end && // A host:port has exactly one ':' in the host (so its first ':' is its
      // last); a bare, unbracketed IPv6 literal ("2a01:e35::1") has >= 2, so
      // its first ':' precedes the last. Only the former has a ':port' to trim.
      indexOfFirstColon === indexOfPort && (end = indexOfPort);
      if (start >= end)
        return noHostname(url, urlIsValidHostname, validate2);
      validate2 && vValid && indexOfIdentifier === -1 && indexOfPort === -1 && charCodeAt.call(url, end - 1) !== 46 && end - start <= 255 && // total length
      end - vLastDot - 1 <= 63 && // last label length
      vLastCode !== 45 && (extractedHostnameValidated = !0), failedValidation = validate2 && !vValid;
    }
    for (; end > start + 1 && charCodeAt.call(url, end - 1) === 46; )
      end -= 1;
    let hostname = start !== 0 || end !== url.length ? url.slice(start, end) : url;
    return failedValidation && isSpecial && hostname.includes("%") ? decodeHostname(hostname) : hasUpper ? hostname.toLowerCase() : hostname;
  }

  // node_modules/tldts-core/dist/es6/src/ip-mapping.js
  var ipMappingFirst = /* @__PURE__ */ new Uint32Array([170, 173, 178, 185, 739, 847, 4447, 6068, 6155, 7468, 7470, 7472, 7491, 7495, 7496, 7580, 7584, 8203, 8288, 8298, 8304, 8308, 8320, 8336, 8337, 8339, 8450, 8492, 8495, 8496, 8517, 8518, 8553, 8557, 8569, 8573, 9312, 9321, 9398, 9421, 9424, 9447, 9450, 12290, 12644, 12881, 12977, 13170, 13252, 13253, 13256, 42994, 42995, 64256, 65024, 65279, 65294, 65296, 65313, 65336, 65345, 65368, 65377, 65440, 113824, 117974, 117997, 118e3, 119155, 119808, 119831, 119834, 119857, 119860, 119883, 119886, 119909, 119912, 119935, 119938, 119961, 119964, 119966, 119987, 119990, 119995, 120013, 120016, 120039, 120042, 120065, 120068, 120071, 120091, 120094, 120117, 120120, 120123, 120143, 120146, 120169, 120172, 120195, 120198, 120221, 120224, 120247, 120250, 120273, 120276, 120299, 120302, 120325, 120328, 120351, 120354, 120377, 120380, 120403, 120406, 120429, 120432, 120455, 120458, 120481, 120782, 120792, 120802, 120812, 120822, 127275, 127277, 127280, 127303, 130032, 917760]), ipMappingLast = /* @__PURE__ */ new Uint32Array([170, 173, 179, 185, 739, 847, 4448, 6069, 6159, 7468, 7470, 7473, 7491, 7495, 7497, 7580, 7584, 8203, 8292, 8303, 8304, 8313, 8329, 8336, 8337, 8339, 8450, 8493, 8495, 8497, 8517, 8519, 8553, 8558, 8569, 8574, 9320, 9331, 9403, 9421, 9429, 9447, 9450, 12290, 12644, 12895, 12991, 13170, 13252, 13253, 13256, 42994, 42995, 64256, 65039, 65279, 65294, 65305, 65318, 65336, 65350, 65368, 65377, 65440, 113827, 117979, 117997, 118009, 119162, 119813, 119831, 119839, 119857, 119865, 119883, 119891, 119909, 119917, 119935, 119943, 119961, 119964, 119967, 119987, 119993, 119995, 120013, 120021, 120039, 120047, 120065, 120069, 120073, 120091, 120099, 120117, 120121, 120125, 120143, 120151, 120169, 120177, 120195, 120203, 120221, 120229, 120247, 120255, 120273, 120281, 120299, 120307, 120325, 120333, 120351, 120359, 120377, 120385, 120403, 120411, 120429, 120437, 120455, 120463, 120481, 120791, 120801, 120811, 120821, 120831, 127275, 127277, 127285, 127303, 130041, 917999]), ipMappingValue = /* @__PURE__ */ new Uint16Array([97, 0, 50, 49, 120, 0, 0, 0, 0, 97, 98, 100, 97, 98, 100, 99, 102, 0, 0, 0, 48, 52, 48, 97, 101, 120, 99, 98, 101, 101, 100, 100, 120, 99, 120, 99, 49, 1010, 97, 120, 97, 120, 48, 46, 0, 1021, 1036, 25697, 25443, 25444, 25698, 99, 102, 26214, 0, 0, 46, 48, 97, 120, 97, 120, 46, 0, 0, 97, 120, 48, 0, 97, 120, 97, 120, 97, 120, 97, 120, 97, 120, 97, 120, 97, 99, 120, 97, 102, 120, 97, 120, 97, 120, 97, 100, 120, 97, 120, 97, 100, 120, 97, 120, 97, 120, 97, 120, 97, 120, 97, 120, 97, 120, 97, 120, 97, 120, 97, 120, 97, 120, 97, 120, 97, 120, 97, 120, 48, 48, 48, 48, 48, 99, 25444, 97, 120, 48, 0]), ipMappingBlocks = /* @__PURE__ */ new Uint32Array([562167821, 983059, 0, 0, 0, 128, 0, 3355443200]);

  // node_modules/tldts-core/dist/es6/src/is-ip.js
  function hexValue(code) {
    if (code >= 48 && code <= 57)
      return code - 48;
    let letter = code | 32;
    return letter >= 97 && letter <= 102 ? letter - 87 : 16;
  }
  function isIpv4(hostname) {
    let end = hostname.length, i = 0;
    for (let numbers = 1; numbers <= 4; numbers += 1) {
      let radix = 10;
      i + 1 < end && hostname.charCodeAt(i) === 48 && (radix = 8, (hostname.charCodeAt(i + 1) | 32) === 120 && (radix = 16, i += 2));
      let start = i, value = 0;
      for (; i < end; i += 1) {
        let code = hostname.charCodeAt(i);
        if (code === 46)
          break;
        let digit = hexValue(code);
        if (digit >= radix)
          return !1;
        value = value * radix + digit;
      }
      if (i === start && radix !== 16)
        return !1;
      if (i === end)
        return value <= 4294967295 >>> 8 * (numbers - 1);
      if (value > 255)
        return !1;
      i += 1;
    }
    return !1;
  }
  function isDottedDecimal(hostname, i, end) {
    for (let numbers = 1; numbers <= 4; numbers += 1) {
      let start = i, value = 0;
      for (; i < end; i += 1) {
        let digit = hostname.charCodeAt(i) - 48;
        if (digit < 0 || digit > 9)
          break;
        if (value = value * 10 + digit, value > 255 || value < 10 && i !== start)
          return !1;
      }
      if (i === start)
        return !1;
      if (numbers < 4) {
        if (hostname.charCodeAt(i) !== 46)
          return !1;
        i += 1;
      }
    }
    return i === end;
  }
  function isIpv6(hostname) {
    let i = 0, end = hostname.length;
    if (hostname.charCodeAt(0) === 91) {
      if (hostname.charCodeAt(end - 1) !== 93)
        return !1;
      i = 1, end -= 1;
    }
    if (i < end && hostname.charCodeAt(i) === 58) {
      if (i + 1 === end || hostname.charCodeAt(i + 1) !== 58)
        return !1;
      i += 1;
    }
    let groups = 0, compressed = !1;
    for (; i < end && groups < 8; ) {
      if (hostname.charCodeAt(i) === 58) {
        if (compressed)
          return !1;
        compressed = !0, groups += 1, i += 1;
        continue;
      }
      let start = i;
      for (; i < end && i - start < 4 && hexValue(hostname.charCodeAt(i)) !== 16; )
        i += 1;
      if (i === start)
        return !1;
      if (i === end)
        return compressed || groups === 7;
      if (hostname.charCodeAt(i) === 46)
        return (compressed ? groups <= 6 : groups === 6) && isDottedDecimal(hostname, start, end);
      if (hostname.charCodeAt(i) !== 58 || i + 1 === end)
        return !1;
      groups += 1, i += 1;
    }
    return compressed && i === end;
  }
  function mapCodePoint(cp) {
    if (cp < 65536 && (ipMappingBlocks[cp >> 13] >>> (cp >> 8 & 31) & 1) === 0)
      return "g";
    let low = 0, high = ipMappingFirst.length - 1;
    for (; low <= high; ) {
      let mid = low + high >>> 1;
      if (cp < ipMappingFirst[mid])
        high = mid - 1;
      else if (cp > ipMappingLast[mid])
        low = mid + 1;
      else {
        let value = ipMappingValue[mid], offset = cp - ipMappingFirst[mid];
        return value === 0 ? "" : value < 128 ? String.fromCharCode(value + offset) : value < 2e3 ? String(value - 1e3 + offset) : String.fromCharCode(value >> 8, value & 255);
      }
    }
    return "g";
  }
  function isMappedIp(hostname) {
    for (let i = hostname.length - 1; i >= 0; i -= 1) {
      let cp = hostname.charCodeAt(i);
      if (cp === 46)
        break;
      if (cp < 128) {
        if (hexValue(cp) === 16 && (cp | 32) !== 120)
          return !1;
        continue;
      }
      if (cp < 55296 && (ipMappingBlocks[cp >> 13] >>> (cp >> 8 & 31) & 1) === 0)
        return !1;
      if (cp >= 56320 && cp <= 57343 && i > 0) {
        let high = hostname.charCodeAt(i - 1);
        high >= 55296 && high <= 56319 && (cp = (high - 55296) * 1024 + (cp - 56320) + 65536, i -= 1);
      }
      let mapped = mapCodePoint(cp);
      if (mapped === "g")
        return !1;
      if (mapped === ".")
        break;
    }
    if (hostname.includes(":"))
      return !1;
    let ascii = "";
    for (let i = 0; i < hostname.length; i += 1) {
      let code = hostname.charCodeAt(i);
      if (code < 128)
        ascii += hostname.charAt(i);
      else {
        let cp = code;
        if (code >= 55296 && code <= 56319) {
          let low = hostname.charCodeAt(i + 1);
          low >= 56320 && low <= 57343 && (cp = (code - 55296) * 1024 + (low - 56320) + 65536, i += 1);
        }
        ascii += mapCodePoint(cp);
      }
    }
    let end = ascii.length;
    for (; end > 1 && ascii.charCodeAt(end - 1) === 46; )
      end -= 1;
    return isIp(ascii.slice(0, end));
  }
  function isNonAsciiIp(hostname) {
    for (let i = 0; i < hostname.length; i += 1)
      if (hostname.charCodeAt(i) >= 128)
        return isMappedIp(hostname);
    return null;
  }
  function isIp(hostname) {
    let last = hostname.length - 1, i = last, code = hostname.charCodeAt(i);
    for (; code >= 48 && code <= 57; )
      i -= 1, code = hostname.charCodeAt(i);
    let decimal = i;
    for (; hexValue(code) !== 16; )
      i -= 1, code = hostname.charCodeAt(i);
    return code === 58 || code === 93 ? isIpv6(hostname) : i === decimal && i !== last && (code === 46 || i === -1) || (code | 32) === 120 && hostname.charCodeAt(i - 1) === 48 && (i === 1 || hostname.charCodeAt(i - 2) === 46) ? isIpv4(hostname) || isIpv6(hostname) ? !0 : isNonAsciiIp(hostname) : code >= 128 || (code | 32) === 120 && (hostname.charCodeAt(i - 1) >= 128 || hostname.charCodeAt(i - 2) >= 128) ? isMappedIp(hostname) : !1;
  }

  // node_modules/tldts-core/dist/es6/src/is-special-use.js
  var SPECIAL_USE_DOMAINS = [
    "test",
    // RFC 6761
    "localhost",
    // RFC 6761
    "invalid",
    // RFC 6761
    "example",
    // RFC 6761
    "example.com",
    // RFC 6761
    "example.net",
    // RFC 6761
    "example.org",
    // RFC 6761
    "local",
    // RFC 6762 (mDNS)
    "onion",
    // RFC 7686 (Tor)
    "alt",
    // RFC 9476
    "home.arpa",
    // RFC 8375
    "ipv4only.arpa",
    // RFC 8880
    "resolver.arpa",
    // RFC 9462
    "service.arpa",
    // RFC 9665
    "6tisch.arpa",
    // RFC 9031
    "eap.arpa"
    // RFC 9965
  ];
  function isSpecialUse(hostname) {
    for (let name of SPECIAL_USE_DOMAINS)
      if (hostname.endsWith(name) && (hostname.length === name.length || hostname.charCodeAt(hostname.length - name.length - 1) === 46))
        return !0;
    return !1;
  }

  // node_modules/tldts-core/dist/es6/src/is-valid.js
  var charCodeAt2 = String.prototype.charCodeAt;
  function isValidAscii(code) {
    return code >= 97 && code <= 122 || code >= 48 && code <= 57 || code > 127;
  }
  function is_valid_default(hostname) {
    if (hostname.length > 255 || hostname.length === 0 || /*@__INLINE__*/
    !isValidAscii(charCodeAt2.call(hostname, 0)) && charCodeAt2.call(hostname, 0) !== 46 && // '.' (dot)
    charCodeAt2.call(hostname, 0) !== 95)
      return !1;
    let lastDotIndex = -1, lastCharCode = -1, len = hostname.length;
    for (let i = 0; i < len; i += 1) {
      let code = charCodeAt2.call(hostname, i);
      if (code === 46) {
        if (
          // Check that previous label is < 63 bytes long (64 = 63 + '.')
          i - lastDotIndex > 64 || // Check that previous character was not already a '.'
          lastCharCode === 46 || // Check that the previous label does not end with '-' (RFC 1035 §2.3.1 LDH).
          // '_' is intentionally NOT restricted: DNS allows any octet (RFC 2181 §11) and
          // WHATWG URL does not treat '_' as a forbidden host code point.
          lastCharCode === 45
        )
          return !1;
        lastDotIndex = i;
      } else if (
        // A forbidden character in the label...
        // Keep these parens: they scope /*@__INLINE__*/ for terser.
        // prettier-ignore
        !/*@__INLINE__*/
        (isValidAscii(code) || code === 45 || code === 95) || // ...or a '-' starting a label (the byte right after a '.'). A label must
        // not begin with a hyphen (RFC 1034 §3.5 / RFC 1035 §2.3.1 LDH, as amended
        // by RFC 1123 §2.1; cf. UTS #46 CheckHyphens). The first label is covered by
        // the leading-character guard above; mirrors the trailing-'-' rule below.
        code === 45 && lastCharCode === 46
      )
        return !1;
      lastCharCode = code;
    }
    return (
      // Check that last label is shorter than 63 chars
      len - lastDotIndex - 1 <= 63 && // Check that the last character is an allowed trailing label character.
      // Since we already checked that the char is a valid hostname character,
      // we only need to check that it's different from '-'.
      lastCharCode !== 45
    );
  }

  // node_modules/tldts-core/dist/es6/src/lookup/extra-suffixes.js
  function extraSuffixLookup(hostname, options, isException, out) {
    let suffix = out.publicSuffix;
    if (suffix === null)
      return;
    let none = hostname.length + 1, exception = none, exceptionIsIcann = !1, rule = none, ruleIsIcann = !1, extra = options.extraSuffixes;
    for (let section = 0; section < 2; section += 1) {
      let isIcann = section === 0, rules = isIcann ? options.allowIcannDomains && extra.icann : options.allowPrivateDomains && extra.private;
      if (Array.isArray(rules))
        for (let r of rules) {
          if (typeof r != "string")
            continue;
          let exceptionRule = r.startsWith("!"), wildcard = r.startsWith("*."), body = exceptionRule ? r.slice(1) : wildcard ? r.slice(2) : r;
          if (body === "" || exceptionRule && !body.includes(".") || !shareSameDomainSuffix(hostname, body))
            continue;
          let start = hostname.length - body.length;
          if (exceptionRule) {
            start < exception && (exception = start, exceptionIsIcann = isIcann);
            continue;
          }
          wildcard && start > 1 && hostname.charCodeAt(start - 2) !== 46 && (start = hostname.lastIndexOf(".", start - 2) + 1), start < rule && (rule = start, ruleIsIcann = isIcann);
        }
    }
    let suffixStart = hostname.length - suffix.length, builtin = isException ? hostname.lastIndexOf(".", suffixStart - 2) + 1 : suffixStart;
    exception <= rule && (isException ? exception < builtin : exception <= builtin) ? (out.publicSuffix = hostname.slice(hostname.indexOf(".", exception) + 1), out.isIcann = exceptionIsIcann, out.isPrivate = !exceptionIsIcann) : (rule < builtin || rule === builtin && !out.isIcann && !out.isPrivate) && (out.publicSuffix = hostname.slice(rule), out.isIcann = ruleIsIcann, out.isPrivate = !ruleIsIcann);
  }

  // node_modules/tldts-core/dist/es6/src/options.js
  function setDefaultsImpl({ allowIcannDomains = !0, allowPrivateDomains = !1, detectIp = !0, detectSpecialUse = !1, extraSuffixes = null, extractHostname: extractHostname2 = !0, mixedInputs = !0, validHosts = null, validateHostname = !0 }) {
    return {
      allowIcannDomains,
      allowPrivateDomains,
      detectIp,
      detectSpecialUse,
      extraSuffixes,
      extractHostname: extractHostname2,
      mixedInputs,
      validHosts,
      validateHostname
    };
  }
  var DEFAULT_OPTIONS = (
    /*@__INLINE__*/
    setDefaultsImpl({})
  );
  function setDefaults(options) {
    return options == null ? DEFAULT_OPTIONS : (
      /*@__INLINE__*/
      setDefaultsImpl(options)
    );
  }

  // node_modules/tldts-core/dist/es6/src/subdomain.js
  function getSubdomain(hostname, domain) {
    return domain.length === hostname.length ? "" : hostname.slice(0, -domain.length - 1);
  }

  // node_modules/tldts-core/dist/es6/src/factory.js
  function getEmptyResult() {
    return {
      domain: null,
      domainWithoutSuffix: null,
      hostname: null,
      isIcann: null,
      isIp: null,
      isPrivate: null,
      isSpecialUse: null,
      publicSuffix: null,
      subdomain: null
    };
  }
  function resetResult(result) {
    result.domain = null, result.domainWithoutSuffix = null, result.hostname = null, result.isIcann = null, result.isIp = null, result.isPrivate = null, result.isSpecialUse = null, result.publicSuffix = null, result.subdomain = null;
  }
  function parseImpl(url, step, suffixLookup2, partialOptions, result) {
    let options = (
      /*@__INLINE__*/
      setDefaults(partialOptions)
    );
    if (typeof url != "string")
      return result;
    let urlIsValid = !1;
    if (options.extractHostname)
      options.mixedInputs ? (urlIsValid = is_valid_default(url), result.hostname = extractHostname(url, urlIsValid, options.validateHostname)) : result.hostname = extractHostname(url, !1, options.validateHostname);
    else {
      let end = url.length;
      for (; end > 1 && url.charCodeAt(end - 1) === 46; )
        end -= 1;
      result.hostname = end === url.length ? url : url.slice(0, end);
    }
    if (options.extractHostname && extractedBracketedHost && result.hostname !== null) {
      if (isIp(result.hostname) !== !0 || !result.hostname.includes(":"))
        return result.hostname = null, result;
      if (options.detectIp)
        return result.isIp = !0, result;
    }
    if (options.detectIp && result.hostname !== null) {
      let isIpAddress = isIp(result.hostname);
      if (result.isIp = isIpAddress === !0, result.isIp)
        return result;
      if (isIpAddress === null && options.validateHostname && options.extractHostname)
        return result.hostname = null, result;
    }
    if (options.validateHostname && options.extractHostname && result.hostname !== null && // Skip the re-scan when `url` was already validated and extractHostname
    // returned it unchanged (same reference => identical string, still valid).
    !(urlIsValid && result.hostname === url) && // Skip the re-scan when extractHostname already validated the host inline
    // (a confirmed-valid simple authority — see extract-hostname.ts).
    !extractedHostnameValidated && !is_valid_default(result.hostname))
      return result.hostname = null, result;
    if (step === 0 || result.hostname === null)
      return result;
    step === 5 && options.detectSpecialUse && (result.isSpecialUse = isSpecialUse(result.hostname));
    let isException = suffixLookup2(result.hostname, options, result);
    return options.extraSuffixes !== null && extraSuffixLookup(result.hostname, options, isException === !0, result), step === 2 || result.publicSuffix === null || (result.domain = getDomain(result.publicSuffix, result.hostname, options), step === 3 || result.domain === null) || (result.subdomain = getSubdomain(result.hostname, result.domain), step === 4) || (result.domainWithoutSuffix = getDomainWithoutSuffix(result.domain, result.publicSuffix)), result;
  }

  // node_modules/tldts-core/dist/es6/src/lookup/fast-path.js
  function fast_path_default(hostname, options, out) {
    if (!options.allowPrivateDomains && options.allowIcannDomains && hostname.length > 3) {
      let last = hostname.length - 1, c3 = hostname.charCodeAt(last), c2 = hostname.charCodeAt(last - 1), c1 = hostname.charCodeAt(last - 2), c0 = hostname.charCodeAt(last - 3);
      if (c3 === 109 && c2 === 111 && c1 === 99 && c0 === 46)
        return out.isIcann = !0, out.isPrivate = !1, out.publicSuffix = "com", !0;
      if (c3 === 103 && c2 === 114 && c1 === 111 && c0 === 46)
        return out.isIcann = !0, out.isPrivate = !1, out.publicSuffix = "org", !0;
      if (c3 === 117 && c2 === 100 && c1 === 101 && c0 === 46)
        return out.isIcann = !0, out.isPrivate = !1, out.publicSuffix = "edu", !0;
      if (c3 === 118 && c2 === 111 && c1 === 103 && c0 === 46)
        return out.isIcann = !0, out.isPrivate = !1, out.publicSuffix = "gov", !0;
      if (c3 === 116 && c2 === 101 && c1 === 110 && c0 === 46)
        return out.isIcann = !0, out.isPrivate = !1, out.publicSuffix = "net", !0;
      if (c3 === 101 && c2 === 100 && c1 === 46)
        return out.isIcann = !0, out.isPrivate = !1, out.publicSuffix = "de", !0;
    }
    return !1;
  }

  // node_modules/tldts/dist/es6/src/data/trie.js
  var nodeFlags = /* @__PURE__ */ new Uint8Array([1, 2, 1, 1, 1, 1, 1, 1, 2, 0, 1, 1, 1, 1, 2, 2, 2, 0, 2, 2, 2, 2, 0, 2, 2, 2, 2, 0, 1, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 0, 2, 0, 1, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 1, 1, 1, 1, 1, 0, 0, 2, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 0, 2, 0, 0, 0, 1, 1, 1, 0, 2, 0, 0, 0, 0, 0, 0, 0, 2, 0, 2, 2, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 1, 0, 2, 1, 1, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 2, 0, 2, 0, 0, 2, 0, 0, 2, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 2, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 2, 2, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 0, 0, 0, 1, 0, 2, 2, 0, 0, 0, 2, 0, 1, 1, 0, 2, 0, 2, 2, 2, 2, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 2, 2, 0, 2, 2, 0, 0, 0, 0, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 2, 2, 0, 2, 2, 2, 2, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 2, 2, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 2, 2, 0, 0, 2, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 2, 2, 1, 0, 2, 0, 1, 1, 1, 2, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 2, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0]), edgeStart = /* @__PURE__ */ new Uint16Array([0, 0, 0, 11, 12, 19, 107, 112, 118, 119, 120, 131, 137, 144, 153, 154, 155, 156, 157, 158, 160, 161, 163, 164, 165, 167, 169, 171, 175, 278, 291, 293, 294, 295, 310, 312, 319, 320, 323, 324, 325, 328, 330, 349, 350, 352, 361, 366, 383, 384, 387, 388, 390, 392, 428, 429, 431, 434, 435, 439, 441, 445, 448, 480, 483, 496, 497, 505, 506, 508, 518, 532, 533, 534, 535, 544, 545, 582, 587, 603, 623, 629, 671, 673, 674, 675, 676, 703, 730, 731, 879, 885, 890, 891, 892, 900, 905, 914, 936, 937, 938, 939, 940, 941, 942, 964, 969, 970, 973, 975, 976, 978, 980, 995, 1012, 1017, 1018, 1022, 1023, 1024, 1025, 1026, 1028, 1031, 1036, 1037, 1038, 1040, 1041, 1044, 1047, 1048, 1049, 1062, 1064, 1076, 1087, 1095, 1097, 1141, 1144, 1148, 1149, 1151, 1154, 1165, 1167, 1177, 1179, 1185, 1187, 1188, 1190, 1193, 1194, 1195, 1248, 1250, 1252, 1273, 1274, 1275, 1276, 1278, 1289, 1320, 1331, 1332, 1345, 1355, 1364, 1372, 1373, 1378, 1392, 1403, 1415, 1427, 1441, 1442, 1453, 1487, 1488, 1489, 1505, 1521, 1533, 1606, 1607, 1609, 1610, 1646, 1665, 1666, 1667, 1668, 1670, 1671, 1672, 1673, 1676, 1680, 1683, 1685, 1719, 1720, 1728, 1729, 1730, 1731, 1732, 1734, 1736, 1738, 1739, 1743, 1744, 1745, 1747, 1749, 1750, 1752, 1753, 1754, 1765, 1766, 1768, 1769, 1773, 1774, 1777, 1784, 1785, 1790, 1794, 1795, 1797, 1798, 1799, 1800, 1801, 1802, 1803, 1805, 1806, 1807, 1808, 1809, 1810, 1811, 1812, 1813, 1815, 1816, 1817, 1818, 1819, 2294, 2297, 2298, 2300, 2307, 2314, 2324, 2328, 2339, 2340, 2341, 2353, 2354, 2356, 2358, 2359, 2367, 2368, 2370, 2371, 2373, 2374, 2375, 2376, 2377, 2452, 2454, 2475, 2476, 2477, 2479, 2480, 2482, 2486, 2487, 2488, 2552, 2553, 2554, 2561, 2567, 2577, 2587, 2640, 2641, 2642, 2652, 2666, 2667, 2670, 2677, 2678, 2686, 2688, 2689, 2690, 2691, 2702, 2703, 2704, 2706, 2707, 2709, 2710, 2719, 2731, 2737, 2739, 2771, 2772, 2776, 2778, 2779, 2781, 2782, 2794, 2795, 2797, 2805, 2812, 2818, 2823, 2824, 2830, 2833, 2839, 2846, 2853, 2861, 2862, 2863, 2901, 2907, 2911, 2929, 2930, 2935, 2953, 2984, 3002, 3004, 3007, 3015, 3017, 3024, 3076, 3100, 3101, 3102, 3103, 3104, 3105, 3106, 3107, 3108, 3115, 3116, 3117, 3118, 3119, 3120, 3122, 3123, 3127, 3214, 3227, 3228, 3665, 3669, 3683, 3735, 3763, 3785, 3843, 3865, 3880, 3943, 3994, 4032, 4068, 4093, 4235, 4281, 4332, 4351, 4385, 4400, 4420, 4450, 4481, 4504, 4535, 4565, 4597, 4624, 4699, 4721, 4759, 4769, 4803, 4822, 4848, 4890, 4940, 4966, 5035, 5036, 5038, 5061, 5084, 5120, 5151, 5168, 5225, 5238, 5262, 5291, 5293, 5327, 5343, 5371, 5676, 5685, 5696, 5703, 5720, 5724, 5730, 5731, 5772, 5774, 5781, 5788, 5797, 5804, 5805, 5806, 5820, 5824, 5839, 5840, 5849, 5850, 5859, 5868, 5874, 5876, 5877, 5878, 5917, 5918, 5920, 5928, 5935, 5948, 5952, 5954, 5955, 5961, 5968, 5982, 5992, 5997, 6005, 6013, 6019, 6020, 6024, 6026, 6027, 6039, 6111, 6112, 6113, 6114, 6116, 6117, 6120, 6122, 6125, 6129, 6130, 6131, 6137, 6138, 6139, 6141, 6143, 6145, 6146, 6147, 6150, 6152, 6155, 6156, 6158, 6358, 6365, 6366, 6367, 6377, 6382, 6399, 6413, 6414, 6423, 6424, 6425, 6429, 6430, 6432, 6434, 6440, 6441, 6444, 6445, 6447, 6448, 6449, 7349, 7352, 7356, 7374, 7383, 7386, 7393, 7394, 7396, 7397, 7398, 7400, 7452, 7453, 7456, 7457, 7576, 7577, 7588, 7589, 7619, 7626, 7629, 7638, 7639, 7640, 7656, 7711, 7903, 7905, 7907, 7908, 7910, 7915, 7928, 7929, 7945, 7952, 7961, 7964, 7967, 7974, 7982, 7987, 7988, 7989, 8003, 8008, 8017, 8018, 8019, 8023, 8057, 8058, 8059, 8061, 8087, 8094, 8102, 8103, 8108, 8116, 8160, 8161, 8167, 8170, 8185, 8190, 8191, 8194, 8196, 8245, 8246, 8252, 8260, 8261, 8272, 8281, 8296, 8300, 8302, 8354, 8355, 8360, 8361, 8364, 8366, 8367, 8370, 8371, 8380, 8394, 8402, 8416, 8426, 8427, 8429, 8430, 8452, 8463, 8469, 8470, 8482, 8494, 8581, 8593, 8600, 8603, 8609, 8636, 8639, 8640, 8641, 8642, 8644, 8647, 8650, 8661, 8663, 8665, 8693, 8768, 8775, 8779, 8780, 8789, 8811, 8812, 8817, 8818, 8900, 8902, 8903, 8904, 8905, 8914, 8918, 8924, 8930, 8936, 8946, 8951, 8953, 8971, 8982, 8988, 8993, 9003, 9009, 9013, 9019, 9025, 10631, 10632, 10633, 10640, 10642]), edgeLength = /* @__PURE__ */ new Uint8Array([2, 3, 3, 3, 3, 3, 3, 3, 3, 5, 8, 8, 2, 2, 3, 3, 3, 3, 3, 8, 5, 5, 5, 5, 5, 3, 3, 5, 5, 9, 12, 19, 8, 19, 8, 11, 9, 9, 8, 7, 7, 6, 8, 9, 16, 10, 7, 7, 11, 8, 6, 6, 9, 7, 11, 7, 14, 4, 4, 4, 4, 4, 4, 10, 7, 6, 6, 6, 6, 10, 10, 6, 10, 10, 22, 11, 9, 10, 10, 10, 9, 10, 8, 7, 7, 7, 8, 21, 13, 11, 11, 9, 10, 9, 13, 10, 8, 8, 9, 12, 9, 7, 10, 7, 7, 13, 7, 3, 3, 3, 3, 3, 2, 3, 3, 3, 3, 3, 1, 4, 5, 3, 3, 3, 3, 3, 8, 10, 7, 4, 6, 3, 3, 3, 3, 3, 3, 2, 5, 3, 3, 3, 3, 7, 2, 2, 2, 2, 2, 2, 3, 3, 3, 1, 7, 8, 5, 2, 2, 7, 4, 5, 7, 2, 2, 1, 4, 1, 11, 2, 2, 17, 10, 7, 13, 2, 9, 9, 5, 5, 8, 5, 5, 5, 5, 5, 5, 5, 5, 5, 3, 3, 3, 3, 3, 5, 5, 5, 5, 11, 9, 9, 8, 9, 8, 11, 9, 9, 7, 9, 9, 13, 7, 7, 14, 7, 7, 6, 6, 6, 6, 7, 6, 6, 6, 6, 6, 6, 10, 9, 7, 11, 9, 7, 4, 4, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 10, 13, 6, 6, 8, 7, 7, 7, 10, 10, 9, 9, 7, 8, 9, 8, 8, 9, 8, 7, 10, 6, 9, 9, 9, 6, 10, 7, 9, 10, 7, 8, 1, 9, 10, 12, 12, 12, 10, 9, 9, 10, 10, 9, 9, 1, 1, 5, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 6, 6, 6, 4, 2, 3, 3, 3, 3, 7, 4, 4, 4, 3, 3, 6, 7, 3, 4, 1, 2, 2, 2, 6, 1, 2, 2, 2, 2, 2, 12, 5, 3, 8, 9, 13, 4, 4, 13, 9, 9, 11, 7, 3, 12, 9, 2, 2, 2, 3, 3, 3, 3, 3, 8, 2, 2, 3, 3, 3, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 3, 7, 10, 15, 15, 7, 15, 20, 15, 9, 10, 10, 12, 14, 14, 14, 12, 12, 12, 12, 12, 14, 14, 10, 10, 10, 10, 14, 9, 9, 9, 9, 10, 14, 14, 14, 13, 13, 14, 9, 9, 9, 9, 9, 9, 7, 8, 6, 8, 8, 6, 8, 13, 8, 8, 6, 13, 8, 11, 13, 8, 6, 13, 8, 6, 9, 10, 10, 12, 14, 14, 14, 12, 12, 12, 12, 14, 14, 10, 10, 10, 10, 9, 9, 9, 10, 14, 14, 11, 13, 13, 9, 9, 9, 9, 9, 9, 2, 6, 9, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 2, 3, 3, 3, 3, 3, 3, 7, 7, 2, 3, 2, 2, 5, 3, 3, 3, 3, 3, 3, 4, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 4, 5, 7, 4, 2, 2, 12, 8, 10, 8, 10, 7, 18, 4, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 5, 2, 2, 3, 3, 3, 5, 5, 3, 8, 8, 6, 8, 6, 6, 4, 6, 7, 7, 7, 10, 11, 2, 5, 5, 3, 3, 3, 3, 3, 3, 5, 5, 6, 11, 10, 7, 7, 7, 4, 4, 4, 2, 3, 3, 3, 3, 3, 2, 2, 7, 5, 5, 3, 3, 3, 3, 3, 3, 3, 3, 7, 7, 7, 11, 7, 6, 9, 6, 6, 8, 10, 8, 6, 8, 13, 4, 4, 4, 4, 4, 10, 8, 11, 8, 8, 8, 10, 10, 7, 5, 4, 4, 4, 10, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1, 2, 2, 2, 2, 2, 2, 5, 5, 5, 5, 5, 5, 5, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 7, 10, 13, 7, 8, 7, 11, 8, 8, 6, 9, 8, 8, 6, 6, 6, 8, 8, 6, 6, 6, 6, 6, 9, 7, 6, 4, 4, 4, 4, 4, 4, 4, 6, 6, 6, 9, 7, 8, 10, 8, 8, 2, 3, 3, 3, 3, 3, 2, 8, 9, 4, 4, 9, 2, 2, 2, 2, 5, 3, 3, 3, 4, 2, 3, 3, 3, 9, 2, 2, 3, 3, 3, 3, 3, 3, 5, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 12, 5, 5, 3, 5, 4, 2, 3, 2, 4, 3, 9, 2, 2, 2, 2, 2, 5, 5, 3, 3, 3, 5, 8, 8, 13, 6, 10, 9, 4, 7, 9, 9, 11, 1, 2, 2, 3, 3, 7, 3, 3, 4, 1, 3, 4, 2, 9, 3, 3, 12, 5, 3, 7, 10, 10, 7, 4, 4, 6, 14, 7, 9, 7, 13, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 8, 15, 4, 4, 2, 3, 3, 3, 7, 4, 12, 14, 9, 9, 2, 3, 3, 3, 5, 3, 2, 2, 7, 2, 7, 6, 6, 7, 2, 4, 2, 2, 2, 2, 2, 2, 8, 8, 8, 9, 5, 2, 3, 3, 3, 3, 3, 3, 10, 7, 4, 4, 4, 4, 3, 4, 2, 3, 3, 3, 3, 3, 10, 7, 4, 4, 4, 4, 2, 3, 3, 3, 3, 10, 7, 4, 4, 4, 4, 3, 9, 6, 6, 6, 9, 13, 9, 2, 2, 2, 8, 7, 9, 5, 3, 3, 3, 5, 5, 13, 12, 9, 10, 7, 7, 8, 7, 6, 8, 6, 11, 12, 7, 10, 4, 4, 4, 7, 8, 8, 11, 6, 7, 9, 8, 7, 10, 8, 9, 15, 7, 11, 8, 5, 4, 7, 2, 3, 3, 3, 2, 14, 10, 2, 14, 10, 2, 14, 3, 9, 13, 13, 10, 14, 16, 17, 11, 2, 14, 2, 14, 3, 9, 13, 10, 14, 16, 17, 11, 14, 10, 14, 2, 7, 3, 10, 7, 14, 10, 2, 14, 10, 9, 9, 17, 6, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 10, 10, 10, 12, 9, 4, 10, 10, 11, 8, 8, 8, 7, 9, 5, 3, 3, 3, 3, 3, 3, 3, 3, 5, 15, 8, 4, 4, 4, 4, 4, 4, 6, 16, 3, 3, 14, 3, 14, 2, 14, 9, 13, 10, 10, 14, 16, 17, 11, 6, 9, 10, 10, 12, 14, 14, 14, 12, 12, 12, 12, 14, 14, 10, 10, 10, 10, 14, 9, 9, 9, 10, 14, 14, 14, 9, 9, 9, 9, 9, 9, 2, 14, 9, 13, 10, 10, 14, 16, 17, 11, 6, 14, 2, 14, 9, 17, 13, 10, 10, 14, 17, 16, 17, 11, 6, 2, 14, 9, 13, 10, 14, 17, 16, 17, 11, 2, 14, 9, 13, 10, 14, 16, 17, 11, 2, 14, 9, 13, 10, 17, 16, 11, 17, 2, 14, 10, 19, 7, 2, 14, 9, 13, 10, 19, 10, 7, 14, 17, 16, 17, 11, 6, 2, 14, 9, 13, 10, 19, 7, 14, 16, 17, 11, 2, 14, 9, 13, 10, 10, 14, 17, 16, 17, 11, 6, 2, 14, 9, 13, 10, 10, 14, 17, 16, 17, 11, 6, 2, 14, 9, 13, 17, 13, 10, 10, 14, 17, 16, 17, 11, 6, 3, 2, 14, 9, 13, 10, 10, 14, 16, 17, 11, 6, 9, 10, 12, 14, 14, 14, 12, 12, 12, 12, 12, 14, 14, 14, 10, 10, 10, 14, 9, 9, 9, 9, 14, 14, 14, 13, 13, 14, 9, 9, 9, 9, 9, 9, 4, 11, 2, 14, 9, 13, 17, 13, 10, 19, 10, 7, 14, 17, 16, 17, 11, 6, 2, 14, 9, 13, 17, 13, 10, 19, 10, 7, 14, 17, 16, 17, 11, 6, 2, 14, 9, 13, 10, 19, 7, 14, 17, 16, 17, 11, 2, 9, 10, 10, 7, 17, 3, 3, 12, 12, 16, 15, 15, 12, 14, 14, 14, 20, 20, 13, 12, 12, 12, 12, 12, 12, 20, 25, 14, 14, 12, 12, 10, 10, 10, 10, 14, 9, 9, 9, 25, 4, 9, 17, 10, 7, 14, 16, 21, 13, 13, 14, 20, 14, 13, 17, 24, 9, 12, 13, 25, 13, 21, 20, 17, 9, 9, 9, 9, 9, 9, 12, 17, 4, 4, 9, 9, 9, 10, 10, 12, 14, 14, 14, 12, 12, 12, 12, 12, 14, 14, 10, 10, 10, 10, 14, 9, 9, 9, 9, 10, 14, 14, 14, 13, 13, 14, 9, 9, 9, 9, 9, 9, 9, 10, 14, 12, 12, 14, 14, 10, 9, 9, 9, 10, 14, 14, 14, 9, 9, 9, 9, 2, 1, 5, 1, 6, 5, 5, 8, 7, 11, 11, 1, 3, 3, 3, 5, 3, 3, 4, 8, 9, 10, 10, 12, 14, 14, 14, 12, 12, 12, 12, 14, 14, 10, 10, 10, 10, 14, 9, 9, 9, 10, 14, 14, 14, 13, 13, 14, 9, 9, 9, 9, 9, 9, 7, 4, 4, 4, 4, 4, 4, 4, 4, 10, 2, 2, 6, 7, 6, 2, 3, 2, 3, 6, 2, 7, 6, 10, 7, 4, 9, 12, 6, 14, 4, 12, 7, 2, 2, 1, 2, 7, 6, 4, 4, 4, 6, 8, 8, 7, 3, 2, 2, 13, 2, 2, 2, 2, 6, 2, 8, 12, 2, 7, 7, 6, 8, 10, 12, 2, 2, 2, 3, 3, 13, 2, 2, 3, 3, 6, 7, 6, 4, 5, 6, 3, 3, 3, 2, 3, 3, 3, 4, 16, 8, 5, 4, 3, 3, 3, 5, 7, 2, 4, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 11, 12, 11, 7, 7, 13, 9, 10, 17, 12, 9, 7, 17, 17, 5, 12, 10, 13, 14, 5, 5, 5, 13, 5, 5, 3, 3, 3, 5, 16, 5, 5, 5, 5, 7, 12, 14, 8, 12, 8, 10, 12, 9, 11, 7, 9, 7, 7, 13, 13, 9, 7, 8, 17, 7, 7, 16, 10, 13, 13, 8, 10, 10, 14, 17, 7, 16, 16, 15, 15, 8, 10, 10, 13, 12, 17, 17, 7, 17, 14, 7, 10, 17, 8, 7, 7, 7, 8, 15, 15, 7, 14, 10, 10, 10, 11, 11, 7, 7, 13, 8, 10, 7, 16, 7, 8, 7, 14, 17, 12, 10, 11, 21, 8, 8, 9, 7, 13, 9, 8, 6, 13, 6, 12, 7, 6, 13, 10, 10, 10, 8, 18, 9, 17, 13, 10, 12, 6, 13, 6, 11, 8, 13, 10, 13, 18, 10, 13, 11, 13, 8, 16, 7, 10, 8, 16, 12, 10, 8, 8, 14, 11, 8, 15, 8, 8, 7, 7, 12, 7, 8, 9, 14, 15, 8, 10, 9, 9, 15, 7, 8, 8, 12, 13, 12, 6, 9, 10, 15, 13, 7, 10, 10, 20, 19, 6, 9, 6, 6, 6, 14, 11, 14, 11, 16, 12, 9, 10, 16, 16, 12, 7, 11, 28, 8, 11, 10, 7, 21, 8, 7, 9, 9, 4, 4, 4, 9, 11, 17, 7, 8, 6, 9, 6, 6, 13, 6, 6, 6, 6, 18, 20, 14, 8, 11, 11, 12, 9, 10, 13, 15, 15, 19, 8, 9, 12, 7, 10, 16, 12, 9, 9, 9, 14, 12, 11, 10, 9, 12, 11, 18, 9, 9, 9, 10, 7, 7, 16, 8, 9, 7, 13, 12, 10, 14, 18, 7, 8, 11, 10, 7, 7, 8, 8, 13, 7, 7, 7, 11, 15, 13, 11, 7, 8, 15, 11, 7, 8, 18, 8, 14, 13, 18, 15, 10, 12, 12, 9, 7, 11, 11, 8, 7, 10, 8, 14, 12, 10, 18, 7, 10, 9, 7, 8, 13, 10, 14, 10, 8, 8, 23, 7, 7, 11, 12, 12, 17, 7, 7, 11, 11, 17, 16, 16, 25, 7, 8, 11, 14, 14, 8, 10, 7, 15, 7, 16, 16, 13, 9, 11, 17, 9, 15, 15, 11, 11, 7, 7, 14, 7, 9, 7, 7, 16, 10, 13, 10, 11, 14, 7, 11, 10, 11, 7, 11, 10, 11, 15, 10, 11, 15, 10, 12, 10, 14, 13, 11, 11, 12, 13, 10, 7, 13, 16, 12, 21, 15, 9, 10, 10, 7, 11, 14, 17, 7, 7, 8, 11, 13, 12, 8, 15, 14, 14, 8, 17, 12, 10, 10, 7, 9, 19, 11, 7, 10, 7, 11, 18, 7, 11, 7, 12, 11, 8, 8, 14, 12, 7, 8, 15, 3, 7, 7, 5, 2, 9, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 2, 5, 3, 3, 3, 3, 3, 3, 4, 4, 3, 3, 3, 3, 3, 3, 5, 11, 6, 4, 7, 10, 7, 7, 11, 1, 10, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 5, 7, 3, 5, 6, 3, 3, 5, 2, 2, 5, 3, 4, 8, 13, 11, 3, 3, 6, 3, 5, 14, 2, 2, 3, 8, 2, 2, 12, 5, 18, 5, 3, 3, 3, 3, 16, 5, 5, 5, 10, 7, 13, 12, 13, 9, 12, 14, 19, 9, 9, 21, 9, 9, 10, 6, 9, 6, 15, 10, 6, 12, 8, 6, 10, 15, 4, 4, 6, 6, 9, 9, 12, 16, 14, 23, 7, 7, 7, 14, 9, 7, 7, 11, 14, 10, 7, 10, 10, 10, 12, 6, 11, 10, 13, 11, 15, 11, 7, 12, 10, 3, 7, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 4, 3, 7, 5, 1, 5, 2, 5, 3, 4, 2, 2, 2, 2, 5, 5, 5, 5, 5, 5, 5, 5, 3, 3, 3, 3, 3, 5, 5, 13, 10, 9, 11, 8, 7, 8, 7, 6, 12, 8, 9, 7, 6, 13, 8, 11, 6, 13, 7, 9, 11, 9, 4, 4, 4, 4, 4, 6, 10, 7, 8, 13, 11, 8, 8, 8, 9, 14, 7, 14, 10, 7, 9, 7, 7, 9, 6, 9, 2, 12, 5, 3, 3, 13, 4, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 2, 3, 3, 3, 3, 3, 3, 3, 3, 4, 5, 5, 5, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 8, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 9, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 2, 2, 2, 5, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 1, 7, 6, 4, 12, 3, 3, 3, 3, 3, 8, 7, 3, 3, 3, 3, 3, 3, 4, 4, 11, 15, 14, 2, 8, 3, 5, 5, 8, 10, 8, 6, 4, 7, 17, 7, 4, 5, 2, 6, 3, 5, 4, 2, 2, 12, 5, 5, 3, 15, 13, 8, 11, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 5, 3, 3, 3, 3, 4, 2, 3, 18, 2, 12, 5, 3, 3, 3, 3, 3, 5, 16, 8, 8, 9, 6, 6, 4, 4, 4, 4, 31, 6, 6, 10, 11, 21, 10, 9, 7, 10, 7, 7, 5, 2, 4, 4, 4, 4, 6, 5, 3, 3, 4, 3, 3, 3, 3, 3, 3, 3, 3, 3, 6, 6, 4, 6, 2, 2, 2, 5, 3, 3, 3, 7, 7, 4, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 2, 3, 3, 3, 3, 8, 2, 3, 3, 3, 3, 3, 5, 9, 11, 3, 3, 3, 3, 4, 4, 3, 3, 3, 3, 3, 5, 10, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 2, 3, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 11, 10, 10, 10, 10, 10, 11, 10, 11, 10, 11, 10, 9, 9, 11, 3, 3, 3, 3, 3, 3, 2, 2, 3, 3, 5, 5, 5, 3, 7, 8, 7, 6, 6, 6, 11, 4, 4, 4, 4, 7, 8, 9, 9, 2, 3, 7, 4, 4, 2, 5, 5, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 2, 2, 5, 5, 5, 5, 5, 3, 3, 5, 5, 5, 7, 7, 6, 6, 6, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 6, 6, 8, 8, 1, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 4, 4, 6, 9, 12, 3, 7, 10, 7, 2, 2, 3, 3, 3, 3, 3, 4, 3, 3, 2, 2, 2, 2, 3, 3, 3, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 5, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 5, 5, 8, 8, 6, 6, 8, 6, 7, 4, 4, 4, 4, 4, 4, 6, 7, 5, 5, 20, 19, 8, 10, 9, 7, 10, 6, 8, 11, 6, 6, 6, 6, 13, 12, 8, 6, 7, 14, 11, 9, 4, 2, 5, 3, 6, 2, 2, 3, 2, 2, 2, 2, 2, 2, 2, 5, 4, 3, 7, 6, 4, 7, 4, 3, 6, 4, 7, 2, 2, 7, 7, 7, 5, 5, 5, 5, 3, 3, 3, 3, 3, 3, 3, 3, 3, 5, 9, 10, 10, 10, 11, 7, 8, 20, 7, 9, 8, 9, 8, 12, 6, 6, 6, 8, 9, 8, 12, 6, 6, 8, 13, 10, 12, 6, 9, 6, 7, 7, 9, 6, 4, 4, 4, 4, 4, 4, 4, 4, 10, 6, 6, 6, 7, 14, 11, 10, 7, 8, 10, 8, 11, 14, 11, 11, 9, 7, 9, 8, 11, 13, 9, 17, 10, 9, 2, 2, 2, 9, 3, 3, 3, 3, 15, 14, 9, 5, 5, 2, 8, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 15, 12, 22, 19, 17, 18, 18, 19, 21, 7, 16, 16, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 7, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 9, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 5, 7, 16, 11, 11, 7, 7, 7, 7, 17, 7, 8, 12, 15, 9, 19, 7, 19, 8, 21, 11, 12, 19, 14, 22, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 16, 16, 19, 24, 12, 7, 14, 7, 12, 7, 8, 10, 10, 13, 7, 12, 12, 7, 7, 10, 18, 15, 12, 16, 7, 14, 12, 17, 10, 16, 17, 12, 17, 25, 7, 7, 7, 13, 6, 9, 6, 9, 18, 6, 6, 11, 20, 10, 6, 6, 6, 6, 6, 6, 17, 6, 6, 6, 15, 6, 6, 6, 6, 6, 8, 14, 11, 12, 11, 15, 13, 19, 17, 21, 7, 18, 8, 13, 13, 8, 12, 8, 6, 6, 13, 6, 15, 15, 16, 6, 6, 16, 6, 6, 6, 14, 6, 18, 6, 6, 6, 17, 18, 9, 13, 15, 8, 19, 8, 15, 15, 18, 14, 16, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 6, 11, 10, 11, 6, 21, 23, 12, 17, 12, 11, 14, 13, 22, 15, 15, 11, 12, 14, 12, 7, 12, 8, 12, 14, 12, 18, 10, 8, 16, 19, 17, 12, 14, 15, 8, 19, 17, 12, 13, 13, 15, 18, 13, 23, 24, 23, 21, 17, 24, 8, 21, 8, 14, 14, 16, 20, 14, 8, 8, 15, 20, 8, 19, 21, 9, 8, 13, 12, 13, 15, 11, 8, 11, 9, 9, 8, 11, 8, 21, 14, 21, 15, 15, 13, 7, 19, 7, 7, 7, 7, 7, 7, 16, 12, 17, 18, 7, 7, 11, 11, 7, 9, 9, 2, 2, 3, 3, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 5, 5, 5, 5, 5, 5, 5, 5, 3, 3, 10, 10, 7, 9, 7, 7, 7, 6, 8, 6, 6, 6, 6, 6, 6, 6, 7, 6, 8, 6, 6, 9, 7, 7, 7, 4, 4, 4, 4, 4, 4, 4, 4, 8, 9, 8, 7, 8, 7, 8, 10, 7, 5, 5, 5, 5, 5, 5, 3, 9, 7, 7, 8, 6, 6, 6, 6, 6, 6, 6, 6, 9, 6, 6, 9, 11, 13, 7, 8, 9, 9, 5, 5, 5, 7, 8, 6, 6, 6, 6, 6, 6, 6, 7, 8, 9, 7, 10, 9, 10, 7, 8, 5, 5, 5, 5, 5, 5, 7, 7, 9, 8, 7, 7, 6, 6, 6, 6, 6, 6, 10, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 9, 10, 4, 4, 4, 4, 8, 7, 7, 10, 10, 9, 8, 8, 15, 9, 8, 8, 8, 8, 8, 9, 10, 9, 10, 7, 8, 13, 5, 5, 5, 5, 5, 3, 3, 7, 7, 8, 6, 6, 6, 4, 4, 11, 9, 7, 8, 9, 10, 7, 5, 5, 5, 5, 5, 3, 3, 7, 6, 6, 13, 7, 9, 8, 7, 5, 5, 5, 5, 5, 5, 5, 5, 3, 3, 3, 3, 7, 8, 7, 8, 13, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 8, 8, 6, 6, 6, 6, 7, 6, 7, 6, 6, 9, 7, 4, 4, 4, 4, 4, 4, 4, 7, 8, 7, 8, 9, 8, 8, 8, 7, 10, 7, 8, 5, 5, 5, 5, 5, 5, 5, 5, 3, 7, 7, 7, 7, 9, 7, 10, 9, 6, 6, 6, 6, 6, 8, 8, 6, 6, 6, 7, 6, 6, 6, 9, 9, 4, 4, 13, 7, 10, 9, 9, 12, 7, 8, 8, 10, 8, 8, 8, 8, 8, 8, 5, 5, 5, 5, 3, 7, 7, 11, 7, 9, 8, 8, 6, 6, 10, 6, 8, 8, 8, 6, 7, 6, 6, 12, 4, 4, 4, 4, 4, 4, 4, 4, 4, 9, 8, 8, 16, 8, 9, 8, 7, 5, 5, 5, 5, 5, 3, 3, 7, 7, 7, 10, 15, 8, 9, 8, 9, 9, 6, 6, 6, 6, 6, 6, 7, 4, 8, 7, 8, 8, 7, 8, 11, 8, 5, 5, 5, 5, 5, 3, 7, 7, 6, 11, 16, 7, 6, 4, 4, 4, 4, 9, 9, 8, 8, 8, 13, 12, 8, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 11, 7, 8, 8, 9, 13, 7, 7, 7, 9, 8, 8, 9, 12, 7, 12, 7, 12, 8, 7, 10, 12, 9, 9, 6, 6, 8, 8, 6, 6, 6, 6, 6, 6, 6, 9, 8, 9, 11, 8, 6, 6, 6, 6, 6, 12, 7, 6, 6, 6, 9, 7, 7, 6, 6, 6, 6, 6, 11, 9, 6, 6, 6, 6, 6, 7, 9, 4, 4, 4, 4, 4, 4, 4, 4, 9, 9, 9, 9, 7, 7, 7, 7, 7, 11, 7, 7, 8, 8, 8, 8, 8, 8, 9, 8, 9, 9, 7, 7, 11, 11, 7, 12, 8, 8, 8, 8, 8, 7, 8, 8, 8, 8, 8, 13, 12, 8, 8, 8, 8, 7, 7, 7, 9, 5, 5, 5, 5, 5, 5, 5, 3, 3, 7, 7, 11, 7, 8, 8, 8, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 10, 11, 6, 7, 9, 4, 4, 4, 4, 4, 4, 9, 9, 8, 9, 8, 8, 8, 7, 7, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 3, 3, 11, 7, 7, 7, 9, 6, 6, 11, 8, 10, 6, 6, 6, 12, 8, 8, 7, 6, 6, 8, 7, 4, 4, 4, 4, 4, 4, 4, 4, 9, 10, 9, 9, 8, 10, 9, 11, 8, 5, 5, 5, 7, 6, 6, 8, 7, 4, 4, 4, 4, 8, 7, 7, 8, 7, 8, 8, 5, 5, 5, 5, 7, 7, 8, 8, 8, 6, 6, 6, 6, 6, 10, 8, 9, 13, 6, 7, 6, 6, 8, 7, 8, 4, 4, 4, 4, 11, 8, 8, 8, 10, 5, 5, 8, 7, 8, 13, 8, 7, 6, 8, 6, 9, 7, 8, 7, 5, 5, 5, 5, 5, 5, 3, 3, 7, 8, 9, 6, 4, 8, 10, 10, 8, 12, 9, 13, 2, 7, 5, 5, 5, 5, 5, 7, 7, 10, 6, 6, 6, 6, 6, 6, 6, 8, 4, 4, 9, 8, 8, 8, 14, 8, 8, 8, 9, 8, 5, 5, 5, 5, 5, 3, 3, 9, 6, 6, 6, 6, 10, 12, 6, 6, 6, 6, 6, 6, 6, 4, 4, 4, 4, 11, 8, 7, 8, 8, 8, 5, 5, 3, 3, 3, 3, 7, 7, 6, 8, 6, 8, 11, 7, 6, 6, 6, 7, 4, 8, 11, 9, 10, 5, 5, 5, 3, 3, 3, 7, 7, 8, 9, 8, 15, 9, 6, 6, 6, 6, 6, 6, 11, 11, 4, 4, 4, 4, 4, 7, 9, 9, 10, 8, 7, 5, 5, 5, 5, 5, 5, 3, 3, 8, 6, 6, 6, 6, 6, 6, 6, 6, 6, 9, 7, 4, 4, 4, 4, 4, 9, 9, 8, 8, 10, 13, 5, 5, 5, 3, 17, 7, 7, 7, 7, 7, 8, 6, 8, 13, 6, 6, 6, 6, 6, 6, 6, 6, 4, 4, 4, 9, 10, 8, 8, 8, 5, 5, 5, 5, 3, 7, 7, 7, 8, 8, 6, 6, 6, 8, 8, 8, 9, 10, 8, 4, 8, 10, 9, 8, 8, 8, 9, 13, 10, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 3, 3, 7, 8, 9, 9, 7, 7, 7, 10, 9, 9, 8, 9, 8, 8, 8, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 8, 12, 6, 6, 6, 6, 6, 6, 6, 6, 6, 12, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 11, 8, 8, 9, 9, 10, 8, 9, 7, 7, 5, 5, 5, 5, 5, 5, 3, 7, 8, 7, 6, 6, 8, 6, 6, 10, 4, 7, 8, 9, 12, 8, 7, 7, 5, 5, 5, 5, 5, 5, 3, 3, 7, 14, 7, 9, 8, 8, 6, 6, 8, 12, 12, 6, 6, 7, 7, 10, 4, 4, 4, 4, 4, 9, 9, 14, 9, 13, 8, 7, 5, 5, 5, 6, 6, 6, 7, 4, 8, 7, 5, 5, 5, 5, 5, 5, 5, 5, 3, 3, 7, 7, 7, 8, 6, 6, 6, 6, 6, 6, 12, 6, 6, 6, 6, 4, 4, 9, 9, 8, 8, 11, 7, 7, 7, 5, 5, 5, 3, 9, 8, 6, 6, 7, 4, 4, 4, 4, 4, 4, 8, 8, 11, 5, 5, 5, 7, 7, 7, 9, 6, 6, 6, 6, 6, 6, 9, 8, 4, 4, 4, 4, 7, 12, 9, 8, 8, 8, 7, 10, 10, 5, 5, 5, 5, 5, 5, 5, 3, 11, 14, 8, 7, 8, 8, 6, 6, 6, 6, 6, 8, 7, 6, 6, 6, 7, 6, 8, 9, 4, 4, 4, 7, 8, 9, 7, 9, 7, 7, 9, 8, 5, 5, 5, 5, 5, 5, 5, 5, 5, 11, 3, 9, 7, 7, 12, 14, 8, 6, 6, 12, 11, 8, 6, 6, 6, 6, 6, 6, 6, 6, 6, 15, 7, 4, 4, 4, 16, 9, 9, 9, 8, 9, 9, 9, 9, 9, 8, 8, 8, 13, 11, 8, 5, 5, 5, 5, 3, 7, 6, 6, 8, 8, 8, 6, 6, 7, 10, 7, 4, 4, 4, 4, 9, 7, 8, 7, 7, 7, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 3, 7, 7, 7, 9, 6, 6, 6, 6, 6, 8, 8, 7, 7, 9, 6, 6, 6, 7, 6, 6, 6, 6, 6, 15, 4, 4, 4, 4, 4, 8, 8, 7, 8, 12, 9, 8, 8, 8, 8, 8, 9, 8, 8, 10, 8, 8, 8, 8, 16, 9, 10, 2, 5, 5, 5, 5, 5, 5, 5, 9, 7, 6, 8, 9, 4, 4, 4, 4, 4, 7, 8, 8, 8, 9, 8, 11, 10, 5, 5, 5, 5, 3, 7, 8, 6, 6, 6, 6, 6, 8, 6, 6, 6, 6, 4, 12, 10, 12, 7, 7, 7, 7, 7, 7, 7, 5, 5, 5, 5, 3, 3, 7, 7, 10, 8, 9, 7, 6, 10, 7, 6, 6, 4, 4, 8, 9, 7, 9, 9, 9, 9, 8, 8, 8, 8, 10, 5, 5, 5, 5, 5, 5, 8, 7, 6, 6, 6, 10, 6, 7, 10, 7, 4, 4, 4, 4, 4, 4, 4, 12, 9, 10, 7, 7, 10, 8, 10, 5, 12, 9, 6, 6, 6, 6, 6, 7, 6, 4, 4, 4, 10, 9, 9, 8, 7, 7, 5, 5, 5, 5, 5, 5, 3, 3, 13, 7, 7, 9, 7, 7, 7, 8, 9, 9, 7, 8, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 13, 9, 15, 15, 4, 4, 4, 4, 4, 10, 10, 9, 8, 9, 8, 8, 9, 7, 8, 7, 8, 5, 5, 7, 6, 6, 6, 4, 4, 4, 7, 8, 11, 8, 5, 5, 5, 5, 5, 5, 5, 7, 6, 6, 6, 6, 6, 6, 9, 11, 10, 7, 4, 4, 4, 9, 8, 8, 5, 5, 5, 5, 5, 9, 9, 6, 6, 6, 6, 6, 6, 6, 9, 9, 4, 4, 4, 4, 8, 8, 8, 9, 9, 8, 8, 8, 13, 2, 4, 2, 7, 5, 5, 5, 5, 5, 5, 9, 9, 6, 6, 6, 6, 10, 8, 8, 8, 6, 6, 6, 4, 4, 9, 8, 10, 8, 9, 8, 8, 8, 9, 8, 8, 5, 3, 3, 3, 11, 6, 6, 6, 7, 6, 6, 6, 4, 4, 9, 8, 5, 5, 5, 5, 5, 3, 11, 8, 6, 6, 6, 6, 6, 9, 7, 4, 4, 14, 10, 9, 8, 12, 8, 8, 8, 11, 15, 8, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 11, 11, 11, 10, 10, 7, 7, 3, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 3, 3, 3, 7, 11, 7, 7, 11, 11, 7, 8, 9, 10, 7, 7, 9, 9, 9, 9, 7, 7, 10, 8, 13, 8, 8, 8, 8, 11, 10, 6, 6, 8, 10, 11, 14, 14, 6, 6, 6, 6, 6, 6, 9, 11, 7, 7, 6, 8, 12, 11, 11, 6, 6, 10, 6, 6, 6, 6, 6, 10, 7, 7, 6, 6, 11, 6, 6, 6, 11, 8, 9, 7, 6, 10, 11, 9, 10, 11, 7, 11, 8, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 8, 6, 6, 8, 9, 10, 9, 6, 6, 6, 10, 6, 6, 6, 6, 11, 10, 11, 10, 9, 8, 7, 7, 7, 7, 11, 14, 8, 10, 9, 9, 8, 8, 7, 11, 8, 8, 8, 11, 11, 10, 10, 9, 10, 8, 11, 10, 8, 11, 9, 12, 8, 10, 8, 11, 8, 9, 9, 11, 11, 10, 11, 13, 8, 7, 8, 8, 9, 7, 8, 8, 8, 8, 7, 8, 2, 2, 2, 2, 2, 2, 2, 4, 4, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 2, 3, 3, 3, 3, 3, 3, 3, 3, 8, 6, 4, 4, 4, 11, 7, 11, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 6, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 5, 5, 5, 5, 3, 3, 3, 3, 3, 8, 7, 7, 8, 8, 4, 4, 8, 7, 7, 7, 9, 7, 8, 9, 8, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 6, 3, 3, 3, 3, 3, 3, 3, 3, 4, 2, 2, 3, 3, 3, 3, 3, 3, 4, 5, 5, 3, 3, 8, 6, 8, 6, 9, 4, 4, 4, 10, 7, 3, 3, 3, 7, 2, 5, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 3, 2, 2, 2, 3, 3, 3, 3, 3, 4, 10, 2, 3, 3, 3, 3, 3, 3, 3, 4, 2, 3, 3, 3, 3, 3, 3, 3, 3, 2, 2, 3, 3, 3, 5, 2, 4, 2, 6, 2, 2, 9, 5, 5, 3, 3, 3, 3, 3, 3, 3, 3, 5, 5, 5, 9, 8, 7, 9, 6, 6, 11, 4, 4, 4, 4, 4, 4, 4, 4, 6, 6, 7, 7, 11, 8, 8, 11, 6, 5, 11, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 2, 2, 3, 3, 3, 3, 3, 3, 6, 4, 4, 4, 4, 3, 3, 3, 3, 5, 7, 2, 3, 3, 3, 3, 3, 8, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 6, 4, 4, 4, 4, 2, 2, 3, 3, 3, 3, 3, 3, 3, 4, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 2, 2, 3, 3, 3, 3, 3, 3, 2, 3, 3, 3, 3, 3, 6, 3, 3, 8, 10, 3, 4, 4, 1, 1, 1, 1, 1, 1, 1, 8, 9, 10, 7, 7, 1, 14, 18, 13, 18, 13, 10, 10, 16, 13, 18, 16, 13, 16, 18, 13, 22, 16, 16, 16, 14, 21, 16, 9, 14, 16, 9, 9, 14, 10, 10, 14, 12, 14, 19, 12, 11, 18, 13, 17, 15, 15, 15, 15, 16, 14, 13, 19, 18, 15, 19, 18, 12, 18, 12, 11, 20, 14, 15, 10, 17, 17, 16, 19, 20, 21, 15, 13, 16, 15, 15, 15, 1, 1, 3, 8, 7, 7, 8, 8, 8, 1, 6, 1, 1, 6, 3, 3, 4, 7, 3, 3, 5, 5, 4, 4, 4, 4, 4, 2, 7, 7, 8, 12, 3, 4, 5, 1, 3, 4, 4, 10, 4, 3, 3, 3, 8, 7, 7, 2, 2, 2, 2, 2, 2, 2, 2, 2, 12, 9, 20, 7, 5, 5, 5, 9, 13, 5, 5, 5, 5, 5, 3, 3, 3, 3, 16, 5, 5, 5, 13, 7, 8, 8, 11, 8, 7, 9, 7, 11, 12, 9, 9, 8, 8, 11, 10, 14, 7, 12, 10, 11, 13, 7, 9, 11, 17, 17, 14, 13, 7, 8, 7, 10, 10, 7, 16, 13, 7, 8, 17, 12, 9, 8, 6, 7, 10, 6, 6, 12, 6, 8, 10, 8, 8, 8, 6, 8, 6, 14, 6, 6, 6, 13, 6, 10, 6, 6, 7, 14, 8, 6, 6, 10, 11, 10, 9, 9, 7, 7, 6, 6, 6, 9, 9, 7, 9, 10, 9, 13, 12, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 6, 6, 6, 8, 8, 6, 8, 9, 10, 9, 7, 10, 10, 8, 7, 8, 7, 10, 12, 9, 8, 10, 15, 8, 7, 8, 8, 7, 7, 15, 13, 7, 10, 9, 14, 18, 16, 7, 24, 7, 8, 10, 11, 16, 8, 14, 7, 9, 9, 9, 13, 19, 14, 15, 14, 11, 7, 13, 9, 10, 7, 13, 9, 10, 11, 12, 8, 9, 2, 3, 5, 8, 7, 4, 4, 15, 10, 5, 3, 3, 3, 3, 3, 5, 4, 4, 4, 2, 2, 2, 2, 2, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 3, 2, 12, 5, 3, 8, 10, 15, 6, 7, 2, 3, 2, 5, 5, 12, 2, 5, 5, 5, 5, 2, 2, 5, 5, 12, 9, 5, 2, 2, 9, 5, 5, 12, 12, 5, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 9, 12, 5, 8, 8, 9, 5, 5, 5, 8, 19, 7, 16, 15, 14, 9, 9, 9, 9, 7, 11, 11, 11, 7, 14, 10, 10, 5, 5, 5, 5, 5, 5, 5, 5, 5, 15, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 9, 9, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 14, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 15, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 5, 5, 5, 5, 5, 5, 5, 12, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 9, 9, 12, 9, 9, 12, 12, 12, 15, 7, 11, 7, 14, 11, 18, 13, 8, 18, 15, 18, 12, 14, 12, 8, 8, 8, 8, 9, 9, 9, 12, 7, 10, 10, 8, 8, 12, 12, 12, 7, 12, 12, 9, 7, 7, 7, 7, 7, 8, 15, 12, 9, 10, 10, 7, 10, 10, 13, 11, 10, 9, 22, 11, 9, 8, 8, 8, 8, 8, 13, 18, 13, 9, 15, 19, 9, 7, 7, 10, 7, 7, 7, 11, 8, 13, 17, 7, 7, 10, 10, 10, 7, 20, 16, 7, 7, 7, 7, 7, 7, 11, 21, 12, 12, 13, 11, 14, 16, 8, 8, 13, 11, 7, 7, 13, 7, 7, 14, 15, 15, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 13, 10, 18, 6, 6, 6, 6, 6, 6, 6, 6, 6, 11, 8, 8, 12, 12, 11, 11, 8, 12, 9, 9, 9, 13, 13, 9, 9, 9, 9, 9, 9, 6, 10, 12, 6, 6, 6, 6, 17, 11, 7, 7, 7, 7, 14, 14, 12, 6, 7, 7, 6, 6, 15, 10, 13, 10, 6, 8, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 13, 9, 9, 15, 13, 6, 12, 12, 6, 19, 11, 10, 7, 7, 16, 8, 19, 17, 9, 9, 9, 9, 9, 6, 6, 6, 10, 8, 16, 8, 6, 6, 9, 6, 6, 6, 6, 6, 6, 6, 6, 8, 8, 8, 6, 7, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 14, 6, 6, 6, 6, 20, 6, 9, 6, 14, 9, 9, 9, 6, 9, 8, 8, 12, 9, 8, 8, 8, 8, 7, 8, 12, 7, 8, 8, 8, 6, 8, 6, 6, 6, 6, 6, 6, 6, 9, 8, 8, 6, 6, 13, 9, 12, 13, 12, 14, 13, 12, 11, 11, 6, 8, 8, 8, 6, 13, 12, 11, 11, 12, 6, 11, 12, 11, 13, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 15, 6, 6, 6, 6, 6, 6, 6, 13, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 8, 8, 8, 8, 6, 18, 6, 12, 13, 13, 13, 9, 10, 15, 9, 12, 6, 6, 6, 6, 6, 6, 6, 6, 9, 15, 10, 9, 10, 13, 9, 19, 8, 18, 17, 10, 10, 8, 8, 6, 6, 6, 6, 6, 6, 10, 14, 8, 16, 16, 9, 8, 15, 8, 8, 10, 12, 14, 7, 7, 8, 8, 7, 7, 7, 7, 8, 13, 13, 11, 9, 9, 9, 12, 10, 17, 8, 11, 9, 7, 7, 14, 8, 14, 14, 7, 7, 7, 7, 7, 7, 14, 7, 7, 7, 7, 7, 10, 10, 8, 14, 7, 7, 7, 7, 8, 8, 8, 8, 8, 17, 9, 7, 15, 7, 8, 12, 7, 9, 14, 7, 7, 7, 9, 13, 8, 14, 7, 16, 18, 13, 15, 14, 12, 13, 10, 15, 9, 7, 7, 7, 10, 13, 15, 15, 9, 9, 9, 9, 19, 11, 7, 11, 11, 13, 8, 8, 8, 8, 7, 12, 19, 17, 9, 9, 13, 7, 7, 7, 9, 7, 7, 7, 12, 13, 15, 10, 8, 8, 14, 15, 12, 13, 13, 8, 12, 14, 7, 11, 7, 14, 15, 13, 12, 8, 8, 8, 8, 11, 13, 15, 15, 8, 13, 12, 8, 8, 8, 13, 10, 16, 14, 11, 8, 8, 12, 12, 9, 15, 15, 12, 12, 13, 8, 8, 9, 12, 13, 9, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 11, 12, 11, 7, 14, 7, 13, 13, 13, 12, 18, 16, 7, 12, 11, 10, 10, 15, 9, 9, 9, 21, 7, 7, 7, 11, 16, 8, 8, 11, 11, 7, 7, 7, 7, 7, 19, 7, 7, 7, 7, 7, 7, 7, 7, 7, 12, 8, 9, 12, 14, 11, 9, 9, 9, 22, 12, 3, 3, 4, 8, 8, 15, 4, 2, 2, 5, 5, 3, 3, 3, 3, 3, 3, 6, 6, 4, 4, 4, 12, 7, 10, 2, 3, 3, 3, 3, 3, 3, 3, 6, 7, 3, 7, 5, 14, 4, 4, 4, 7, 10, 4, 1, 3, 3, 6, 2, 4, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 4, 2, 2, 5, 3, 4, 2, 2, 2, 2, 2, 2, 2, 11, 5, 5, 5, 11, 5, 5, 3, 5, 5, 5, 5, 11, 14, 13, 9, 11, 9, 12, 8, 11, 11, 8, 11, 16, 9, 9, 7, 10, 9, 12, 8, 15, 6, 6, 7, 6, 6, 13, 10, 8, 11, 8, 6, 6, 6, 12, 16, 6, 11, 7, 8, 9, 18, 6, 6, 9, 4, 4, 6, 13, 6, 6, 6, 6, 8, 8, 9, 16, 7, 7, 14, 7, 8, 8, 8, 7, 7, 7, 7, 7, 7, 15, 13, 7, 10, 7, 7, 10, 12, 16, 15, 7, 9, 9, 14, 11, 11, 10, 9, 10, 8, 12, 7, 8, 7, 7, 10, 12, 7, 12, 8, 7, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 5, 5, 5, 5, 5, 5, 3, 3, 5, 5, 5, 10, 8, 8, 6, 6, 6, 7, 4, 4, 4, 4, 4, 8, 7, 10, 9, 7, 9, 9, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 3, 7, 4, 5, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 5, 5, 5, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 5, 6, 6, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 9, 8, 2, 2, 2, 8, 12, 7, 7, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 8, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 5, 5, 5, 7, 11, 9, 8, 8, 8, 7, 8, 9, 7, 7, 9, 7, 7, 7, 10, 7, 7, 10, 9, 10, 6, 6, 6, 6, 6, 6, 15, 7, 8, 9, 9, 8, 6, 6, 10, 9, 6, 8, 13, 9, 7, 6, 6, 6, 6, 6, 6, 12, 6, 6, 7, 6, 7, 6, 6, 6, 10, 10, 7, 6, 6, 6, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 6, 14, 6, 6, 7, 7, 9, 6, 6, 6, 6, 9, 9, 8, 9, 10, 9, 8, 9, 12, 7, 7, 7, 8, 7, 10, 12, 11, 9, 10, 7, 7, 7, 9, 10, 10, 8, 12, 9, 7, 7, 9, 8, 8, 8, 10, 7, 7, 8, 9, 9, 7, 7, 7, 8, 2, 4, 2, 4, 6, 3, 4, 2, 3, 3, 3, 3, 2, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 5, 5, 3, 3, 3, 3, 3, 3, 3, 3, 5, 5, 8, 6, 4, 7, 3, 3, 3, 3, 3, 3, 3, 12, 3, 3, 3, 3, 3, 3, 4, 4, 2, 3, 5, 3, 4, 7, 3, 3, 3, 3, 3, 3, 4, 3, 3, 3, 3, 3, 3, 3, 4, 3, 3, 3, 6, 4, 3, 4, 2, 2, 2, 5, 3, 3, 3, 3, 3, 5, 4, 4, 4, 4, 2, 7, 6, 8, 9, 2, 2, 2, 2, 3, 3, 3, 5, 7, 2, 3, 3, 8, 7, 7, 2, 2, 8, 5, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 5, 5, 8, 7, 7, 6, 10, 6, 9, 7, 11, 4, 6, 8, 8, 7, 8, 7, 4, 5, 4, 2, 7, 5, 5, 5, 5, 3, 3, 3, 11, 8, 8, 9, 6, 6, 8, 7, 4, 4, 4, 4, 7, 6, 8, 7, 7, 2, 2, 3, 3, 3, 3, 4, 3, 3, 3, 3, 3, 3, 3, 3, 7, 2, 2, 5, 3, 3, 2, 3, 3, 3, 3, 3, 3, 4, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 12, 5, 5, 3, 3, 3, 5, 10, 12, 6, 15, 4, 6, 6, 7, 14, 9, 3, 3, 3, 3, 3, 8, 2, 2, 3, 5, 5, 5, 3, 3, 3, 3, 3, 3, 8, 8, 4, 6, 8, 7, 5, 8, 4, 6, 11, 2, 2, 4, 7, 3, 3, 2, 9, 8, 8, 5, 5, 5, 3, 3, 3, 3, 5, 5, 5, 9, 9, 7, 7, 6, 6, 10, 6, 8, 8, 6, 8, 9, 7, 4, 4, 4, 4, 4, 7, 6, 6, 8, 7, 7, 9, 10, 9, 9, 7, 8, 11, 8, 7, 7, 3, 3, 3, 3, 3, 4, 4, 2, 3, 3, 3, 3, 3, 4, 7, 6, 2, 5, 5, 11, 6, 7, 6, 4, 8, 9, 11, 2, 2, 3, 3, 3, 3, 3, 3, 3, 2, 2, 5, 3, 3, 3, 3, 3, 9, 9, 6, 4, 8, 7, 7, 5, 9, 8, 6, 2, 6, 8, 7, 8, 5, 5, 5, 5, 5, 3, 3, 3, 16, 8, 7, 7, 7, 8, 7, 7, 7, 7, 9, 6, 9, 6, 10, 7, 7, 7, 6, 10, 8, 9, 11, 11, 8, 4, 4, 10, 8, 8, 6, 9, 6, 11, 8, 8, 8, 15, 7, 8, 9, 5, 3, 3, 3, 3, 3, 5, 2, 2, 3, 8, 9, 3, 9, 10, 7, 3, 2, 2, 2, 2, 2, 2, 3, 6, 4, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 2, 3, 3, 3, 3, 3, 3, 3, 11, 5, 3, 3, 3, 3, 3, 3, 3, 3, 6, 7, 4, 4, 2, 3, 3, 3, 3, 3, 3, 3, 12, 7, 12, 4, 6, 4, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 2, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 11, 10, 6, 4, 6, 10, 8, 3, 3, 3, 3, 3, 3, 3, 3, 5, 4, 4, 4, 2, 2, 2, 2, 2, 2, 2, 2, 5, 3, 4, 4, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 10, 5, 5, 5, 5, 5, 5, 3, 3, 3, 3, 3, 3, 3, 3, 7, 8, 8, 7, 13, 12, 10, 10, 8, 8, 7, 7, 9, 12, 11, 6, 6, 8, 8, 9, 7, 7, 7, 10, 15, 10, 4, 4, 4, 4, 4, 11, 8, 8, 9, 7, 9, 14, 14, 12, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 12, 5, 5, 11, 10, 7, 9, 3, 8, 7, 3, 15, 13, 11, 4, 4, 2, 2, 2, 19, 7, 5, 5, 3, 3, 3, 3, 3, 3, 3, 3, 5, 22, 18, 6, 14, 17, 4, 4, 4, 19, 16, 18, 2, 3, 3, 7, 2, 3, 2, 3, 3, 6, 4, 2, 3, 3, 2, 5, 3, 3, 3, 3, 3, 3, 3, 9, 9, 2, 3, 2, 2, 2, 3, 3, 3, 5, 7, 14, 7, 7, 12, 9, 13, 6, 11, 6, 10, 9, 7, 7, 8, 12, 12, 8, 8, 8, 10, 7, 7, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 5, 10, 7, 8, 11, 8, 12, 9, 4, 4, 14, 7, 7, 9, 13, 2, 3, 3, 3, 3, 3, 3, 2, 3, 3, 3, 1, 2, 2, 3, 3, 3, 3, 3, 3, 5, 2, 2, 5, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 8, 4, 4, 4, 3, 2, 3, 3, 3, 3, 5, 2, 2, 2, 2, 2, 2, 2, 5, 5, 5, 5, 3, 3, 3, 3, 3, 3, 3, 3, 3, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 12, 9, 8, 8, 9, 8, 6, 17, 6, 6, 6, 8, 8, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 4, 4, 8, 8, 9, 9, 9, 7, 7, 7, 7, 7, 7, 7, 9, 9, 9, 7, 8, 8, 8, 10, 7, 13, 10, 8, 9, 3, 3, 5, 3, 5, 3, 3, 3, 3, 3, 7, 7, 6, 6, 10, 13, 11, 11, 8, 8, 9, 8, 9, 9, 10, 10, 10, 11, 10, 10, 13, 13, 16, 15, 11, 12, 9, 9, 10, 9, 11, 10, 9, 9, 14, 7, 8, 3, 10, 7, 7, 3, 3, 2, 2, 2, 5, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 6, 7, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 4, 11, 6, 6, 7, 4, 6, 2, 2, 3, 3, 3, 1, 3, 3, 3, 3, 3, 3, 6, 4, 4, 2, 2, 2, 3, 3, 3, 3, 4, 4, 6, 6, 6, 6, 5, 4, 4, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 9, 11, 6, 10, 9, 12, 7, 7, 11, 14, 9, 7, 12, 3, 3, 7, 12, 11, 12, 7, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 9, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 3, 3, 3, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 11, 5, 5, 5, 5, 5, 5, 5, 5, 11, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 5, 5, 5, 5, 5, 5, 5, 3, 3, 3, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 3, 3, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 3, 10, 3, 3, 3, 11, 3, 5, 9, 11, 8, 12, 14, 9, 7, 8, 7, 7, 11, 11, 7, 7, 10, 9, 8, 10, 9, 7, 7, 7, 7, 7, 7, 8, 8, 7, 11, 8, 8, 8, 7, 7, 10, 8, 7, 13, 12, 7, 17, 10, 8, 8, 11, 7, 11, 11, 14, 7, 11, 7, 8, 6, 9, 20, 8, 7, 9, 16, 7, 10, 6, 11, 10, 8, 9, 7, 16, 11, 11, 9, 8, 9, 8, 8, 8, 11, 8, 15, 8, 8, 9, 7, 8, 8, 11, 10, 7, 5, 7, 10, 10, 15, 7, 7, 7, 8, 7, 8, 8, 10, 11, 10, 10, 10, 11, 11, 7, 8, 6, 8, 8, 10, 6, 8, 6, 6, 7, 8, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 16, 6, 15, 6, 7, 11, 11, 7, 9, 10, 11, 13, 10, 6, 16, 8, 10, 12, 11, 6, 6, 6, 6, 6, 6, 6, 10, 6, 10, 7, 7, 7, 11, 7, 11, 6, 6, 6, 6, 6, 6, 17, 7, 7, 6, 6, 12, 22, 6, 6, 6, 6, 6, 8, 6, 6, 6, 6, 7, 6, 6, 5, 6, 6, 8, 11, 6, 9, 14, 11, 9, 11, 7, 7, 8, 6, 6, 6, 8, 10, 9, 6, 6, 6, 6, 9, 7, 6, 6, 6, 6, 6, 15, 6, 4, 4, 4, 6, 4, 17, 8, 11, 6, 6, 9, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 6, 6, 6, 6, 10, 6, 10, 6, 6, 6, 6, 12, 8, 6, 6, 6, 6, 6, 6, 6, 6, 6, 9, 6, 6, 6, 6, 18, 6, 6, 6, 8, 9, 10, 7, 8, 9, 10, 11, 7, 13, 6, 8, 8, 6, 6, 14, 7, 7, 7, 7, 10, 7, 14, 9, 6, 6, 9, 15, 9, 7, 14, 6, 11, 14, 13, 7, 12, 8, 7, 7, 7, 7, 7, 12, 7, 10, 9, 16, 6, 8, 6, 5, 17, 6, 8, 10, 4, 6, 4, 10, 15, 17, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 8, 4, 4, 11, 7, 4, 4, 7, 7, 7, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 19, 17, 6, 10, 11, 6, 6, 6, 6, 18, 6, 6, 11, 4, 4, 4, 5, 6, 6, 6, 9, 5, 6, 4, 6, 6, 4, 6, 6, 6, 6, 10, 6, 6, 4, 6, 6, 10, 6, 10, 6, 6, 6, 6, 11, 6, 6, 10, 6, 6, 8, 6, 6, 6, 8, 6, 11, 4, 11, 9, 10, 9, 11, 4, 8, 4, 11, 12, 7, 9, 8, 6, 7, 7, 8, 12, 12, 11, 13, 10, 11, 7, 7, 7, 9, 7, 11, 10, 7, 7, 7, 16, 11, 10, 11, 17, 9, 9, 8, 8, 7, 7, 7, 9, 7, 7, 7, 14, 7, 13, 9, 11, 10, 14, 10, 10, 12, 11, 10, 7, 10, 5, 14, 8, 8, 8, 9, 7, 8, 7, 7, 9, 8, 7, 8, 7, 7, 7, 7, 7, 7, 7, 11, 8, 10, 8, 7, 8, 14, 11, 8, 9, 9, 9, 8, 24, 10, 10, 12, 7, 7, 15, 11, 8, 8, 12, 11, 8, 9, 9, 7, 8, 9, 10, 11, 10, 11, 7, 12, 7, 7, 11, 9, 8, 14, 13, 12, 8, 11, 10, 8, 8, 7, 7, 14, 9, 10, 8, 9, 11, 7, 14, 8, 8, 13, 8, 8, 12, 7, 10, 14, 14, 11, 9, 10, 9, 9, 7, 7, 11, 11, 13, 9, 13, 5, 5, 5, 7, 9, 5, 11, 12, 14, 8, 7, 7, 11, 10, 9, 7, 8, 8, 7, 10, 11, 11, 5, 5, 7, 5, 5, 5, 7, 7, 15, 7, 7, 8, 7, 15, 12, 12, 10, 7, 8, 7, 11, 7, 7, 7, 23, 11, 8, 8, 11, 10, 7, 8, 11, 7, 19, 7, 7, 6, 9, 9, 9, 11, 3, 4, 7, 8, 6, 6, 4, 10, 8, 2, 2]), edgeChild = /* @__PURE__ */ new Uint16Array([1, 0, 0, 0, 1, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 8, 0, 0, 0, 0, 1, 1, 1, 8, 9, 1, 0, 0, 0, 0, 0, 0, 0, 1, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8, 1, 1, 1, 1, 1, 18, 1, 1, 1, 1, 1, 1, 8, 1, 8, 1, 1, 1, 1, 1, 1, 1, 1, 8, 14, 1, 1, 27, 1, 1, 8, 1, 1, 8, 1, 1, 1, 1, 1, 15, 24, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 21, 1, 1, 1, 1, 1, 1, 1, 1, 22, 1, 8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 23, 1, 1, 1, 1, 17, 1, 19, 1, 1, 8, 16, 1, 1, 1, 1, 1, 8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 25, 1, 1, 1, 1, 1, 8, 1, 1, 1, 1, 8, 1, 26, 1, 1, 20, 1, 1, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 1, 29, 30, 31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 1, 1, 8, 8, 8, 8, 1, 38, 0, 0, 0, 1, 1, 1, 1, 41, 40, 1, 1, 1, 1, 1, 39, 1, 1, 1, 1, 43, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 44, 0, 0, 0, 0, 45, 46, 0, 0, 0, 0, 8, 1, 1, 1, 8, 1, 1, 1, 49, 51, 51, 51, 49, 51, 49, 49, 50, 51, 49, 51, 49, 49, 49, 49, 49, 49, 51, 49, 49, 50, 49, 49, 49, 49, 51, 52, 52, 50, 51, 49, 49, 49, 49, 49, 8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 55, 57, 55, 55, 55, 57, 55, 56, 55, 58, 55, 56, 56, 55, 55, 55, 56, 58, 56, 58, 55, 56, 56, 8, 60, 60, 59, 61, 56, 58, 55, 55, 53, 54, 62, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 65, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 1, 1, 72, 73, 8, 1, 1, 71, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8, 8, 82, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 87, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 85, 88, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 86, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 1, 8, 1, 1, 1, 1, 98, 1, 100, 1, 1, 1, 1, 1, 1, 1, 1, 103, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 106, 106, 1, 1, 8, 1, 109, 1, 1, 1, 1, 1, 1, 1, 107, 1, 108, 1, 110, 1, 1, 1, 1, 1, 111, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 119, 120, 1, 1, 1, 1, 1, 1, 122, 122, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 130, 131, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 131, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 131, 1, 1, 1, 1, 1, 1, 1, 1, 1, 135, 132, 134, 129, 1, 133, 1, 1, 123, 1, 1, 1, 1, 126, 1, 136, 1, 1, 1, 1, 1, 1, 128, 1, 1, 117, 1, 118, 1, 8, 137, 115, 121, 1, 1, 8, 1, 1, 8, 1, 116, 124, 1, 8, 8, 8, 127, 125, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 1, 8, 8, 1, 1, 1, 1, 1, 8, 143, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 8, 145, 1, 1, 1, 1, 1, 1, 1, 1, 146, 147, 8, 8, 144, 142, 51, 51, 149, 55, 55, 148, 151, 150, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 154, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 152, 0, 0, 0, 0, 1, 0, 153, 141, 1, 0, 1, 1, 8, 8, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 157, 156, 23, 1, 1, 8, 8, 1, 23, 8, 8, 1, 1, 1, 1, 1, 143, 1, 1, 161, 1, 1, 1, 1, 162, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 1, 1, 145, 1, 1, 161, 1, 1, 1, 1, 162, 1, 1, 1, 143, 1, 1, 1, 161, 1, 166, 1, 1, 1, 162, 1, 1, 143, 1, 1, 1, 166, 1, 1, 1, 1, 1, 143, 1, 1, 1, 1, 1, 1, 1, 1, 143, 1, 1, 166, 1, 1, 166, 1, 1, 1, 1, 1, 1, 1, 172, 1, 1, 1, 161, 1, 1, 166, 1, 1, 1, 162, 1, 1, 172, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 145, 1, 1, 161, 1, 166, 1, 1, 1, 162, 1, 1, 143, 1, 1, 161, 1, 166, 1, 1, 1, 162, 1, 1, 143, 1, 1, 1, 1, 161, 1, 166, 1, 1, 1, 162, 1, 1, 1, 143, 1, 1, 161, 1, 1, 1, 1, 178, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 1, 181, 1, 1, 172, 1, 1, 1, 1, 1, 161, 1, 1, 166, 1, 1, 1, 162, 1, 1, 172, 1, 1, 1, 1, 1, 161, 1, 1, 166, 1, 1, 1, 162, 1, 1, 172, 1, 1, 1, 1, 1, 166, 1, 1, 1, 1, 176, 168, 168, 8, 1, 8, 180, 1, 1, 1, 1, 1, 169, 169, 169, 163, 1, 1, 1, 167, 169, 173, 179, 1, 1, 1, 1, 167, 167, 1, 1, 165, 163, 176, 167, 171, 184, 175, 184, 1, 1, 182, 1, 175, 164, 167, 1, 1, 1, 1, 167, 1, 170, 1, 1, 1, 8, 1, 185, 1, 174, 1, 1, 1, 174, 173, 177, 183, 165, 176, 1, 1, 1, 1, 1, 1, 187, 187, 187, 187, 187, 187, 187, 187, 187, 187, 187, 187, 187, 187, 187, 187, 187, 187, 187, 188, 187, 187, 188, 187, 187, 187, 187, 189, 189, 187, 187, 188, 187, 188, 187, 187, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 191, 8, 1, 1, 8, 1, 1, 8, 8, 8, 8, 1, 8, 8, 8, 8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 206, 1, 208, 209, 207, 206, 206, 1, 1, 212, 1, 213, 211, 1, 8, 1, 1, 1, 1, 1, 1, 8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 225, 206, 206, 206, 206, 225, 1, 1, 1, 1, 228, 229, 227, 1, 1, 1, 1, 1, 1, 231, 231, 1, 1, 1, 231, 231, 233, 234, 232, 1, 236, 1, 1, 1, 9, 241, 9, 1, 8, 244, 245, 246, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 8, 1, 1, 1, 210, 214, 1, 1, 1, 160, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 239, 1, 1, 1, 9, 1, 1, 1, 1, 252, 1, 1, 249, 1, 1, 1, 1, 1, 1, 1, 1, 8, 1, 1, 1, 1, 1, 1, 1, 1, 8, 1, 1, 1, 1, 1, 8, 1, 1, 1, 196, 1, 1, 1, 1, 1, 1, 197, 221, 1, 1, 1, 217, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 204, 1, 1, 1, 1, 1, 1, 1, 222, 1, 1, 1, 1, 238, 1, 224, 1, 1, 1, 186, 1, 226, 1, 220, 1, 1, 1, 223, 1, 1, 1, 8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 202, 1, 8, 1, 1, 1, 8, 1, 1, 1, 1, 205, 1, 1, 1, 219, 1, 8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 8, 1, 254, 1, 1, 1, 1, 1, 194, 1, 1, 1, 1, 1, 1, 1, 1, 1, 242, 1, 1, 1, 1, 1, 1, 237, 1, 1, 1, 1, 1, 1, 8, 1, 1, 1, 1, 1, 1, 1, 1, 193, 195, 1, 1, 1, 1, 199, 8, 1, 204, 1, 1, 1, 1, 1, 1, 1, 243, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 255, 198, 1, 1, 1, 1, 1, 1, 1, 248, 1, 1, 1, 203, 1, 1, 1, 218, 1, 195, 1, 235, 215, 8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 222, 1, 1, 1, 1, 201, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 190, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 216, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 250, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 8, 1, 251, 1, 1, 195, 1, 1, 1, 1, 200, 1, 1, 1, 216, 1, 1, 1, 1, 8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 8, 1, 1, 1, 240, 1, 1, 1, 192, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 230, 1, 1, 1, 8, 8, 1, 1, 1, 1, 1, 1, 1, 253, 1, 1, 247, 1, 1, 8, 1, 1, 1, 8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 265, 0, 0, 0, 0, 0, 266, 0, 0, 0, 0, 0, 0, 1, 8, 1, 1, 1, 270, 1, 1, 1, 0, 271, 1, 268, 269, 1, 1, 1, 1, 1, 1, 276, 1, 278, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 274, 1, 1, 1, 1, 1, 280, 1, 1, 8, 1, 8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 279, 1, 1, 1, 8, 1, 1, 1, 1, 275, 1, 1, 1, 273, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 277, 1, 1, 1, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 1, 8, 1, 1, 1, 1, 8, 1, 1, 1, 1, 1, 1, 1, 286, 1, 1, 14, 1, 1, 1, 1, 1, 8, 8, 283, 284, 1, 1, 1, 1, 1, 285, 1, 1, 1, 1, 8, 1, 1, 1, 1, 1, 1, 1, 290, 1, 288, 1, 1, 8, 1, 17, 1, 1, 1, 1, 1, 1, 291, 1, 1, 1, 287, 289, 8, 8, 1, 1, 1, 1, 1, 1, 1, 291, 8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 300, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 304, 304, 1, 0, 0, 0, 0, 0, 1, 8, 0, 0, 0, 0, 0, 0, 0, 0, 187, 1, 309, 310, 1, 8, 1, 1, 1, 1, 8, 312, 1, 1, 311, 1, 1, 314, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 319, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 8, 1, 1, 1, 0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 8, 0, 332, 0, 0, 333, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 1, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 349, 1, 1, 1, 1, 1, 1, 0, 0, 65, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 1, 1, 0, 357, 0, 0, 0, 0, 0, 0, 0, 0, 0, 359, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 8, 1, 1, 1, 1, 1, 377, 377, 378, 377, 0, 1, 216, 1, 1, 14, 373, 1, 371, 0, 0, 0, 0, 0, 0, 0, 374, 1, 1, 379, 1, 1, 249, 1, 1, 1, 1, 372, 1, 1, 368, 1, 375, 1, 366, 1, 376, 1, 367, 1, 1, 1, 1, 1, 1, 1, 8, 1, 1, 1, 1, 1, 8, 370, 370, 1, 1, 1, 369, 1, 9, 1, 1, 8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 8, 1, 1, 1, 1, 8, 1, 1, 1, 1, 1, 365, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 382, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 314, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 422, 422, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 414, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 1, 1, 1, 0, 1, 390, 401, 1, 1, 389, 424, 1, 395, 1, 1, 387, 419, 1, 1, 405, 386, 391, 1, 1, 1, 398, 429, 407, 1, 1, 1, 1, 1, 1, 408, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 0, 417, 421, 0, 0, 88, 1, 1, 0, 415, 392, 428, 393, 396, 403, 1, 418, 0, 1, 0, 88, 412, 410, 1, 0, 0, 1, 1, 1, 0, 0, 0, 0, 431, 1, 1, 402, 1, 88, 1, 0, 1, 1, 1, 434, 1, 0, 0, 88, 409, 0, 1, 388, 1, 1, 1, 0, 1, 1, 411, 1, 0, 1, 1, 1, 0, 1, 436, 399, 1, 1, 0, 1, 0, 0, 427, 0, 1, 1, 1, 88, 420, 1, 1, 416, 413, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 394, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 426, 0, 88, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0, 0, 1, 1, 430, 1, 1, 1, 0, 0, 433, 0, 0, 0, 1, 406, 1, 0, 88, 432, 1, 0, 0, 0, 0, 435, 1, 1, 0, 0, 1, 0, 1, 0, 404, 0, 400, 0, 1, 1, 1, 0, 1, 1, 0, 423, 397, 425, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 444, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 8, 1, 1, 1, 8, 452, 452, 1, 1, 1, 8, 8, 1, 1, 452, 1, 1, 8, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 464, 1, 1, 0, 1, 1, 1, 1, 249, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 482, 482, 1, 1, 0, 0, 366, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 495, 1, 494, 1, 1, 1, 1, 1, 1, 1, 1, 1, 499, 1, 8, 8, 1, 1, 1, 1, 1, 8, 1, 1, 1, 1, 507, 1, 1, 1, 509, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 506, 1, 501, 1, 1, 1, 1, 488, 1, 1, 1, 1, 1, 1, 1, 1, 1, 502, 8, 1, 1, 1, 1, 508, 1, 1, 1, 503, 497, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 366, 1, 485, 1, 1, 8, 505, 1, 1, 366, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 490, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 508, 1, 1, 1, 1, 366, 1, 504, 1, 1, 1, 498, 492, 1, 1, 1, 1, 1, 493, 1, 510, 496, 1, 1, 1, 1, 1, 491, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 486, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 500, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 489, 1, 1, 1, 1, 1, 487, 1, 265, 511, 1, 1, 1, 1, 1, 8, 1, 1, 1, 1, 8, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 1, 0, 0, 1, 0, 1, 0, 1, 1, 0, 0, 0, 517, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 8, 1, 73, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 522, 0, 522, 522, 522, 522, 522, 522, 522, 0, 522, 522, 522, 522, 522, 1, 522, 522, 522, 0, 522, 522, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 527, 526, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 531, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 524, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 525, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 533, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 522, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 530, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 523, 0, 0, 534, 529, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 528, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 522, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 523, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 522, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 532, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 544, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 243, 243, 1, 548, 1, 1, 1, 547, 1, 1, 1, 1, 1, 543, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 545, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 549, 1, 1, 546, 1, 1, 1, 1, 1, 1, 1, 1, 422, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 550, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 554, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 562, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 1, 1, 8, 1, 565, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 570, 1, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 8, 8, 1, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 1, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 1, 1, 1, 1, 1, 0, 0, 0, 1, 0, 0, 0, 1, 65, 1, 1, 8, 8, 8, 8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 585, 1, 1, 1, 1, 1, 1, 586, 1, 1, 1, 1, 1, 1, 1, 584, 1, 1, 1, 1, 1, 1, 1, 8, 1, 1, 589, 284, 1, 1, 1, 588, 8, 8, 1, 1, 8, 1, 8, 1, 8, 1, 1, 1, 1, 1, 590, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 594, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, 1, 1, 8, 1, 600, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 141, 1, 1, 1, 8, 605, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 116, 1, 1, 1, 1, 8, 1, 1, 1, 1, 1, 8, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 610, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 1, 1, 622, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 153, 1, 1, 273, 1, 8, 36, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 1, 636, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 265, 1, 378, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 641, 1, 1, 1, 1, 1, 0, 643, 0, 88, 0, 642, 0, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 8, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 650, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 645, 645, 0, 649, 647, 645, 645, 645, 645, 645, 651, 645, 645, 655, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 652, 649, 645, 645, 649, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 647, 645, 645, 645, 645, 645, 653, 645, 645, 645, 645, 645, 645, 0, 0, 0, 1, 654, 1, 1, 1, 648, 1, 1, 1, 1, 1, 1, 646, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 8, 659, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 668, 0, 0, 0, 0, 0, 1, 8, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 8, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 8, 1, 1, 8, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 105, 70, 329, 355, 463, 596, 0, 4, 74, 281, 302, 331, 356, 384, 438, 465, 0, 556, 578, 597, 661, 11, 0, 66, 97, 449, 461, 481, 639, 0, 553, 577, 593, 678, 0, 36, 6, 0, 516, 557, 666, 624, 76, 0, 7, 334, 303, 439, 518, 468, 599, 88, 662, 0, 640, 358, 470, 521, 11, 114, 337, 563, 6, 36, 0, 360, 88, 441, 88, 539, 12, 6, 140, 296, 322, 0, 679, 567, 0, 627, 0, 69, 6, 6, 299, 104, 2, 484, 450, 462, 660, 0, 6, 0, 6, 335, 112, 6, 625, 558, 601, 0, 519, 440, 320, 336, 10, 77, 113, 663, 604, 442, 361, 348, 471, 155, 80, 339, 608, 568, 665, 628, 385, 380, 535, 6, 81, 158, 13, 323, 297, 581, 609, 629, 573, 613, 634, 677, 42, 6, 308, 343, 383, 353, 263, 36, 587, 616, 263, 47, 261, 313, 344, 354, 458, 475, 537, 321, 0, 79, 626, 0, 455, 469, 347, 88, 295, 88, 0, 644, 607, 561, 341, 473, 88, 443, 437, 0, 0, 0, 11, 618, 635, 262, 0, 476, 459, 592, 575, 637, 681, 94, 263, 48, 345, 447, 477, 633, 0, 569, 342, 324, 88, 260, 89, 33, 440, 36, 6, 445, 381, 352, 670, 656, 583, 612, 572, 0, 306, 90, 36, 457, 474, 0, 36, 478, 0, 264, 657, 576, 11, 460, 479, 263, 296, 95, 267, 658, 638, 620, 538, 480, 448, 298, 272, 96, 64, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 686, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 466, 0, 0, 0, 0, 0, 0, 0, 0, 91, 669, 138, 0, 0, 564, 611, 0, 0, 0, 0, 0, 0, 0, 32, 0, 614, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 520, 0, 466, 0, 0, 0, 0, 560, 0, 305, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 294, 0, 0, 0, 0, 0, 0, 0, 683, 0, 0, 0, 0, 0, 682, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 446, 0, 0, 0, 540, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 75, 0, 0, 0, 363, 0, 0, 551, 0, 0, 0, 0, 0, 0, 456, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 256, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 574, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 552, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 317, 330, 0, 0, 0, 0, 0, 591, 326, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 571, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 512, 0, 0, 0, 364, 0, 0, 0, 0, 83, 0, 301, 0, 0, 0, 0, 0, 0, 28, 0, 0, 0, 0, 632, 0, 0, 0, 0, 664, 580, 0, 0, 0, 0, 292, 0, 0, 0, 0, 0, 0, 514, 0, 0, 536, 0, 0, 0, 0, 0, 67, 0, 0, 0, 315, 63, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 84, 0, 0, 0, 0, 0, 0, 0, 294, 0, 0, 0, 0, 0, 328, 676, 0, 78, 0, 0, 0, 0, 0, 0, 0, 0, 0, 685, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 159, 0, 327, 0, 0, 0, 0, 0, 0, 631, 0, 0, 0, 0, 0, 0, 582, 0, 0, 0, 0, 0, 0, 0, 0, 0, 630, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 68, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 258, 0, 0, 0, 0, 0, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 93, 0, 559, 0, 0, 0, 0, 0, 617, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 93, 92, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 542, 0, 541, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 307, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 513, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 338, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 598, 0, 0, 0, 0, 0, 0, 0, 0, 346, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 75, 282, 0, 0, 0, 0, 0, 0, 0, 0, 0, 93, 0, 672, 0, 0, 615, 0, 0, 0, 0, 0, 0, 0, 0, 0, 293, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 675, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 579, 0, 0, 0, 93, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 325, 0, 555, 0, 680, 0, 0, 483, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 454, 0, 0, 0, 606, 0, 102, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 37, 0, 0, 0, 0, 0, 0, 35, 101, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 340, 0, 0, 0, 259, 0, 0, 0, 0, 0, 0, 621, 0, 0, 0, 0, 139, 0, 0, 0, 0, 0, 623, 0, 0, 0, 0, 0, 0, 0, 466, 472, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 451, 0, 362, 0, 0, 0, 0, 0, 5, 0, 0, 0, 0, 318, 0, 0, 350, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 595, 0, 0, 0, 467, 0, 0, 453, 0, 0, 0, 0, 0, 0, 667, 0, 0, 0, 602, 0, 0, 99, 0, 603, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 566, 515, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 34, 0, 0, 34, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 316, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 466, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 674, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 673, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 684, 0, 0, 0, 0, 0, 619, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 351, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 671, 0, 0, 257, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 689, 689, 689, 689, 689, 689, 689, 688, 690]), labelText = "zzorgmilcomschnetedugovdrrformsfeedbackofficialaccoorgmilschnetgovmagazinemediaunioncargopilotgroupcaarespressworksaerodromeworkinggroupair-traffic-controlaircraftaccident-preventioneducatormarketplaceambulanceinsurancecateringairportrepbodyenginesoftwaremodellingair-surveillanceconsultingchartertrainermaintenanceservicesdesignflightskydivingfreightassociationstudentgroundhandlingdgcafuelclubtaxicrewshowballooningexpresstraderbrokerauthoragentsairtrafficjournalistsafetyconsultantmicrolightaccident-investigationparachutingequipmentproductionfederationrecreationscientistnavigationengineertradingglidingleasingresearchpassenger-associationentertainmentparaglidinghangglidingaerobaticrotorcraftemergencycertificationgovernmentaeroclubexchangelogisticschampionshiphomebuiltcouncilconferencecontrolairlinecivilaviationjournalorgcomnetedugovcoorgcomnomnetobj*appslitngofforgcomnetuwukiloappsrelumesiteairoappdevsframerorgmilcomnetedugovcoradio2naorgcomnetcommuneedogpbcoitgvorgedugovspreviewfrontendrelayononstagingauthcloudsandboxupid*mtls*privatelinkeuuseditor-canvas-devproductionstagingeditor-canvasuktypedreamdeveloperbravemochawindsurfwewebaivenmirenupsunneolownextbegetngrokclerkwale2bwebcsbrunsoftrputercrbtsone9xflutterflowcloudzyroplurabasecodigatespawnbasesliplanethefusebasemodelencelambforgemysoftrstatikcmsshiptodaymagicpatternsnetlifyhostneyondigitaloceanrailwayrigawayhostedclaudepymaiahasurabotdashretoolvercelgithubluyanigadgetreplitcloudflarebrainercetelebitedgecomputeevervaultagent37exponyatnoopstrwencrfrmrpplxzeaburwasmerframerzeropsonakuruaiwebinfrarocketpreviewmythexconvexmedusajsspritesgetadriwithampagilevibesonherculeseasypanelstreamlitglideosabasthansnowflakefastedgemesserliloginlinehackclubcodepennorthflankbase44corespeedfoundablestaticrunloop32ngrok-freevesenceblacktopsclerkstagelovableon-fleek*us-west-3ap-south-2us-central-2us-central-1eu-central-1ap-south-1us-west-2us-east-2eu-north-1ap-north-1us-west-1us-east-1*rcloudintsegorgmilcomgobbetnetintedugovturmusicasenasamutualcoopv6dnsip6uriurnin-addre164homeirisgovdixdaemoncloudnssthwien*inexexkunden4accogvormymyspreadshop4lima2ixortsinfofuturecmsfuturehosting12hpprivfuturemailinglima-cityfunkfeuer123webseitednshomemelmyspreadshopcloudletswasantqldvicactnswtascatholicwasaqldvictasidwasantozqldorgcomvicasnactnetedugovnswtasconfcomairflowlambda-urltransfer-webapptransfer-webappairflowtransfer-webapptransfer-webapp-fipstransfer-webappeu-west-3ap-south-2eu-south-2eu-central-2ap-southeast-3ap-southeast-4ap-northeast-3eu-central-1mx-central-1me-central-1ca-central-1il-central-1ap-northeast-1ap-southeast-1me-south-1af-south-1eu-south-1ap-south-1ap-southeast-7us-west-2eu-west-2ap-east-2us-east-2eu-north-1ap-southeast-2ap-northeast-2ap-southeast-5us-gov-west-1us-gov-east-1ap-southeast-6ca-west-1us-west-1eu-west-1us-east-1ap-east-1sa-east-1privatenotebookstudiolabelingnotebookstudionotebooknotebook-fipslabelingnotebookstudionotebook-fipsnotebookstudio-fipsnotebook-fipsnotebookstudionotebook-fipsnotebookstudioeu-west-3ap-south-2eu-south-2eu-central-2ap-southeast-3ap-southeast-4ap-northeast-3eu-central-1me-central-1ca-central-1il-central-1ap-northeast-1ap-southeast-1me-south-1af-south-1eu-south-1ap-south-1us-west-2eu-west-2us-east-2eu-north-1ap-southeast-2ap-northeast-2experimentsus-gov-west-1us-gov-east-1ca-west-1us-west-1eu-west-1us-east-1ap-east-1sa-east-1onrepostsagemakercopporgmilcompronetintedugovbiznameinfoshoprsorgmilcomnetedugovbrendlyresolvenzauscotvstoreorgcomnetedugovbizinfoidacaicoittvorgmilcomschnetedugovinfocloudezproxysiteacmymyspreadshopkuleuvenwebhostingtransurl123websitecloudnsinterhostsolutionsddns5476103298edgfacbmlonihkjutwvqpsryxzbarsycoororgcomedumyftpno-iporxcloud-ipfor-somemmafanfor-morewebhopselfipjozidyndnscloudnsdscloudfor-thefor-betteractivetrailcoeconorestooteorgcomeconeteduassurmoneyafricaarchitectesrestaurantloisirstourismavocatsinfoagrounivcoorgcomnetedugoviatvdeportesaludtksatorgmilcomwebgobnetinteducienciaboliviarevistacooperativaempresanombreindustriamusicapatriamedicinademocraciapoliticapuebloindigenaplurinacionalarteblogwikiinfoagrotransportenoticiasprofesionalacademiaeconomiaecologiamovimientotecnologianaturalpagesappsgroksailsimplesitecepesebamapadfmgalampbacscpirngorotomtrjspaprrprrsesmscepesebamapadfmgalampbacscpirngorotomtrjspaprrprrsesms*biaamfmtcmptvfeirasampajampanatalbelemananiradiog12medindfndbmdtrdthepoaggfjdfdefinfenflegsegongengcngorgzlgslglogppgmillelqslcimcomnomadmjabimbbibbsbabcrectecsjcetcpscpvhudieticriapipsiecnbiorioecogeoteoodoproatoartfstmatvetdetbetnetcntnotfotgrueduajuespappreptmpemparqsrvadvdevgovntrturagrjorfarjusmusdesvixxyzcozfozslzbhzmaringasantamariacampinagrandegoianiasorocabafloripasaobernardocuritibaboavistarecifeaparecidasaogoncasalvadorcuiabamorenamacapalondrinacontagemsocialfortalmaceioleilaoosascoriobranconiteroi9guacutcheblogflogvlogwikitaxicoopmanauspalmascaxiasjoinvillebaruericampinassantoandreribeiraoriopretoweorgcomnetedugovv0windsurfshiptodaypathfrmrcloudsitecomeaccoagricorgnetgovshopofmilcomgovmediatechzacoorgcomnetedugsjgovmydnspenfnlabnbmbgcbcqconcontnuyksknsmyspreadshopno-ipawdevboxbarsyonidatemfuinabusavinstanceseceuguukussryzespawnpvfloccsxhidnscloud-ipmyphotosfantasyleaguetwmailcleverappsscrappingccwucloudnsftpaccesslocalhostgame-serverleeccbotgovobjectsrmalpgcust*svcalp1aeappenginermalpgmyspreadshop4lima2ixsquare7cloudscale123websitefirenet12hpflowgotdnslinkyard-cloudcloudnslima-citydnskingobjectstorageedaccogooruskzorgcomnetinteduxyzaéroportxn--aroport-byaassogouvcomilgobgovcloudnses-1ca-central-1ap-southeast-2eu-west-1us-east-1euvipit1eurarubait1s3lbwebsites3websiteru-spbru-mskelasticcsrunstnukukcaukusnl-ams-1fr-par-1fr-par-2functionsnodess3ddlwhmrdbfnck8sifrs3-websitecockpitscblmgdbdtwhkafkpubprivs3ddlwhmrdbk8sifrs3-websitecockpitscblmgdbdtwhkafks3ddlrdbk8sifrs3-websitecockpitscblmgdbdtwhkafkk8sscalebookpl-wawfr-parnl-amsbaremetalsmartlabelinginstancesdechk2kuleuvenlaravelvoorloperurownoxazapscwhstgrvaporonline-serverobservablehqelementorantagonistreclaimhostneyjoteluluencowaycodarajelasticmatlabmagentositetrendhostingaxarnetjenv-arubajelejotehostravendbemergentherculestrafficplexconvexkeliwebserveboltbegetcdnstaticson-rancherprimetelonstackitunison-servicesdnshomeinfusion-ailinkyardbarsyjelecloudnscocomnetgovmycn-northwest-1cn-north-1s3s3-accesspoints3-websites3s3-accesspointrdsdualstacks3-deprecatedemrappui-prods3-websiteemrstudio-prods3-object-lambdaemrnotebooks-prodexecute-apis3s3-accesspoints3s3-accesspointrdsdualstackemrappui-prods3-websiteemrstudio-prods3-object-lambdaemrnotebooks-prodexecute-apicn-northwest-1cn-north-1cn-northwest-1ebcomputeelbcn-north-1airflowcn-northwest-1cn-north-1oncn-northwest-1cn-north-1amazonawssagemakeramazonwebservicesdirectasgdsdhehahljlnmhbacscahqhshhihnlnynsnmofjbjzjxjtjhkcqtwgsjssxnxjxgxxzgz網絡网络公司orgmilcomnetedugovxn--55qx5dcanva-appsxn--io0a7iquickconnectcanvasitekhsjxn--od0algcanva-codemyqnapcloudsrvrlessclustersrealtimestorageleadpagescarrdcrdorgmilcomnomnetedugovhidnsmazeusercontentsupabaserdpareplmypiumsoxmitotaplpagesfirewalledreplitowodevwebview-assetsvfswebview-assetss3s3-accesspointdualstackemrappui-prods3-websiteaws-cloud9emrstudio-prods3-object-lambdaemrnotebooks-prodexecute-apicloud9eu-west-3ap-south-2eu-south-2eu-central-2ap-southeast-3ap-southeast-4ap-northeast-3eu-central-1me-central-1ca-central-1il-central-1ap-northeast-1ap-southeast-1me-south-1af-south-1eu-south-1ap-south-1ap-southeast-7us-west-2eu-west-2us-east-2eu-north-1ap-southeast-2ap-northeast-2ap-southeast-5ca-west-1us-west-1eu-west-1us-east-1ap-east-1sa-east-1s3s3-accesspointdualstackemrappui-prods3-websiteaws-cloud9emrstudio-prods3-object-lambdaemrnotebooks-prodexecute-apicloud9consent-portals3s3-accesspointdualstackanalytics-gatewayemrappui-prods3-websiteaws-cloud9emrstudio-prodbedrock-agentcores3-object-lambdaemrnotebooks-prodexecute-apicloud9s3s3-accesspointdualstackemrappui-prods3-websiteemrstudio-prodbedrock-agentcores3-object-lambdaemrnotebooks-prodexecute-apis3s3-accesspointdualstackemrappui-prods3-websiteemrstudio-prods3-object-lambdaemrnotebooks-prodexecute-apis3s3-accesspointdualstacks3-deprecateds3-websitebedrock-agentcores3-object-lambdaexecute-apibedrock-agentcores3s3-accesspoints3-websites3-accesspoint-fipss3-fipss3s3-accesspointdualstackemrappui-prods3-websites3-accesspoint-fipsaws-cloud9s3-fipsemrstudio-prodbedrock-agentcores3-object-lambdaemrnotebooks-prodexecute-apicloud9s3s3-accesspointdualstackemrappui-prods3-websites3-accesspoint-fipss3-fipsemrstudio-prods3-object-lambdaemrnotebooks-prodexecute-apis3s3-accesspointdualstackemrappui-prods3-websiteaws-cloud9emrstudio-prodbedrock-agentcores3-object-lambdaemrnotebooks-prodexecute-apicloud9s3s3-accesspointdualstackemrappui-prods3-websiteaws-cloud9emrstudio-prodbedrock-agentcores3-object-lambdaemrnotebooks-prodexecute-apicloud9s3s3-accesspointdualstacks3-deprecatedanalytics-gatewayemrappui-prods3-websiteaws-cloud9emrstudio-prodbedrock-agentcores3-object-lambdaemrnotebooks-prodexecute-apicloud9vfss3s3-accesspointdualstackemrappui-prods3-websiteaws-cloud9emrstudio-prods3-object-lambdaemrnotebooks-prodexecute-apicloud9eu-west-3ap-south-2eu-central-2ap-southeast-3ap-southeast-4ap-northeast-3eu-central-1mx-central-1me-central-1ca-central-1il-central-1ap-northeast-1us-northeast-1ap-southeast-1me-south-1af-south-1ap-south-1ap-southeast-7us-west-2eu-west-2ap-east-2us-east-2ap-southeast-2ap-northeast-2ap-southeast-5us-gov-west-1us-gov-east-1ap-southeast-6ca-west-1us-west-1eu-west-1us-east-1ap-east-1sa-east-1mrapaccesspoints3s3-accesspointdualstacks3-deprecatedanalytics-gatewayemrappui-prods3-websites3-accesspoint-fipsaws-cloud9s3-fipsemrstudio-prodbedrock-agentcores3-object-lambdaemrnotebooks-prodexecute-apicloud9s3s3-accesspointdualstacks3-deprecatedanalytics-gatewayemrappui-prods3-websites3-accesspoint-fipsaws-cloud9s3-fipsemrstudio-prodbedrock-agentcores3-object-lambdaemrnotebooks-prodexecute-apicloud9s3s3-accesspointdualstackemrappui-prods3-websites3-accesspoint-fipss3-fipsemrstudio-prodbedrock-agentcores3-object-lambdaemrnotebooks-prodexecute-apis3eu-west-3ap-south-2eu-south-2computes3-ap-northeast-2elbrdss3-ap-east-1s3-sa-east-1s3-us-gov-west-1s3-eu-central-1s3-ca-central-1eu-central-2ap-southeast-3ap-southeast-4ap-northeast-3s3-website-us-west-2s3-website-eu-west-1s3-external-1eu-central-1me-central-1ca-central-1il-central-1s3-us-west-1s3-eu-west-1s3-website-sa-east-1s3-website-ap-southeast-2ap-northeast-1ap-southeast-1s3-us-west-2s3-eu-west-2me-south-1af-south-1eu-south-1ap-south-1ap-southeast-7us-west-2eu-west-2us-east-2s3-website-ap-southeast-1s3-1s3-globals3-ap-northeast-3eu-north-1airflowap-southeast-2s3-us-gov-east-1s3-fips-us-gov-east-1s3-me-south-1s3-ap-south-1ap-northeast-2s3-website-us-west-1ap-southeast-5s3-eu-north-1s3-ap-southeast-1s3-website-us-gov-west-1compute-1s3-eu-west-3us-gov-west-1s3-website-ap-northeast-1us-gov-east-1s3-fips-us-gov-west-1s3-website-us-east-1s3-ap-southeast-2ca-west-1us-west-1eu-west-1us-east-1ap-east-1sa-east-1s3-us-east-2s3-ap-northeast-1authauthauth-fipsauth-fipseu-west-3ap-south-2eu-south-2eu-central-2ap-southeast-3ap-southeast-4ap-northeast-3eu-central-1mx-central-1me-central-1ca-central-1il-central-1ap-northeast-1ap-southeast-1me-south-1af-south-1eu-south-1ap-south-1ap-southeast-7us-west-2eu-west-2ap-east-2us-east-2eu-north-1ap-southeast-2ap-northeast-2ap-southeast-5us-gov-west-1us-gov-east-1ap-southeast-6ca-west-1us-west-1eu-west-1us-east-1ap-east-1sa-east-1eu-west-3eu-south-2ap-southeast-3eu-central-1ca-central-1ap-northeast-1ap-southeast-1ap-south-1us-west-2eu-west-2us-east-2eu-north-1ap-southeast-2ap-northeast-2ap-southeast-5eu-west-1us-east-1ap-east-1sa-east-1csrsites*sharedframeframeservicesbuilderstg-builderdev-builder*ociocpocsazuregcpawsdemoinstanceeu-west-3ap-south-2eu-south-2eu-central-2ap-southeast-3ap-southeast-4ap-northeast-3eu-central-1me-central-1ca-central-1il-central-1ap-northeast-1ap-southeast-1me-south-1af-south-1eu-south-1ap-south-1ap-southeast-7us-west-2eu-west-2us-east-2eu-north-1ap-southeast-2ap-northeast-2ap-southeast-5us-gov-west-1us-gov-east-1ap-southeast-6ca-west-1us-west-1eu-west-1us-east-1ap-east-1sa-east-1previeweu-4us-4us-1eu-1us-2eu-2us-3eu-3s3-websitekrkrobjectprivateobjectkrkrskrkrsobjectkrprivateobjectkr-privatecomputepaasrag-cloudrag-cloud-chjcloudjcloud-ver-jpcdemonodebalancermembersipeuxvsoncillaocelotonzayalilynxsphinxfentigercustomercaracalapisgkrobjectstoragedesgkrusobjectkrkr-naverkr-naver-devkrprivatewebsiteobjectkr-naverkr-privatekr-naver-devjpjpkrjp4jp5s3-website-jpjpkrjp4jp5objectprivateobjecto365cloudstaticxendevaosqaaosapp001testcode-builder-stgplatformmediasiteprojedrydpagesstagingjsbkk1x0desazacncoitrueu4uhkukgrbrushatenadiarymyspreadshopcutveysitesfrom-flfrom-wvwebspace-hosttheworkpchatenablogcursorusercontentservesarcasmsakuratanwixsitefin-ncloudstoragegov-ncloudstoragegiizeis-into-carsdnsiskinkyadobeaemcloudis-a-therapistpgfogmyvncdojinis-an-actressfldrvkozowqa2jpnmexprgmrfirewall-gatewaydynnscafjsfbsbxooguyfrom-gawoltlab-demois-a-anarchistwiardwebteaches-yogadattowebtb-hostinglive-websiteservegamegotpantheonfrom-nhsubsc-payfrom-ohfrom-cadyndns-officeztna-dingtalkhomelinuxfrom-maservebbsstreakusercontentfrom-okfrom-wyfastly-terrariumis-a-llamaqualyhqportalserveexchangeon-vaporvivenushopciscofreakgrayjayleaguesmetaaiusercontentfrom-iais-a-libertariansaves-the-whalesawenusercontenttaveusercontentyolasiteoperaunitepoint2thisframersandboxis-a-catererclaudeusercontentlinodeusercontentfrom-vagithubusercontentsells-for-lesshosteurcanva-appsplaystation-cloudddnsfreefrom-pafrom-prfrom-waddnskingoutsystemscloudhotelwithflightmydattois-a-nascarfanmydbserverminiserverdamnserverservehumouris-a-playerfrom-nvfrom-nmemergentagentgentappsamplifyappfrom-kyis-an-accountantnfshostserveircfrom-akpythonanywherestackhero-networkpostman-echolikescandydyndns-mailobservableusercontentserveftpmyxcladefreeboxosfrom-utcdn77-storageamazonawsneat-urlnclouddyndns-serverlinodeis-a-teacherfrom-vtgleezemythic-beastsus1-pleniteu1-plenitla1-plenitpaywhirlservecounterstrikejdevcloudhealth-carereformis-into-animegoogleapisis-a-painterafricaisa-hockeynutatmetais-an-actora2hostedis-a-democratdatadetectest-le-patrondigitaloceanspacesonhomemadeis-a-designeris-a-hunterlinodeobjectstemp-dnsissmarterthanyoufrom-arsimplesiteevennodetownnews-stagingis-a-liberalgooglecodejelasticservemp3qualyhqpartnerdyndns-free1cooldnsest-a-la-masiondrayddnsdynuddnsfrom-orfrom-miis-a-bloggerfrom-himydobisscanvacodeis-an-engineerest-a-la-maisonupsunappfreshasitedevinappsmyasustorwpenginepoweredfrom-ctservep2psame-appmyshopblocksthingdustdataaspirethemesbbrootlikes-piediscordsezis-with-thebandlpusercontentis-leetshopitsite3utilitiesis-a-personaltrainerquanticxusercontentladeskis-a-chefkgdroplogoipselfipbase44-sandboxnospamproxyalibabacloudcsmesswithdnsphronusercontentauthgearappsiamallamawithgooglelutrausercontentmochausercontentframercanvasmytabitdyndns-homew-credentialless-staticblitzcpserverdiscordsaysis-a-nurseappspotatlassian-isolated-3premotewdfrom-mtwixstudiohtml2sitecode0emm180rvekrunappvisordeploymyactivedirectoryawsappsmytuleapdnsabrpolyspaceqbuserrenderbuiltwithdarkboutirgotdnsabrdnsdopaascanva-hosted-embedawsglobalacceleratorhomesecuritypcmyiphostditchyouripxverstorageclever-clouddyndns-ipon-aptibleis-a-musicianhosted-by-filessecuritytacticsappspaceusercontenthomeunixstrapiappsame-previewcf-ipfsmycloudnaselasticbeanstalkis-certifieddontexistkasserverik-serverdrive-platformatlassian-3pfirebaseappncpstorageherokuappawsapprunnerbarsycenteris-a-cubicle-slaveservehttpmyshopifyis-a-guruquicksytessiiitesorsitesmagicpatternsappis-a-cpameteorappfrom-wiis-a-rockstarbumbleshrimpdattolocaldatabricksappsreadthedocs-hostedfrom-rifamilydsdyndns-picsmyoxypagesplesknsbplaceddnsaliasdynaliasdyndns-remotedoomdnsip-ddnsblogdnsis-a-doctorroutingthecloudamazoncognitobarsyonlinedsmynasddnsgurucloudflare-ipfsdeus-canvasfrom-idsmushcdnpagespeedmobilizergcorecdndyndns-at-homeunusualpersonhosted-by-previderis-a-republicandyn-o-saurstreamlitappworkisboringonthewificprapidqualifioappis-uberleetis-slickgetmyipwpdevcloudtypeformdyndns-at-workgentlentapismynascloudw-corp-staticblitzfrom-ingeekgalaxyservebeerfrom-mdonrenderspace-to-rentaivencloudappspacehostedwafaicloudcodespotblogspotatlassian-3p-us-gov-modfrom-ndfrom-msis-a-techieis-a-studentcustomer-ociis-a-photographerdurumisfrom-ksmassivegriddyndns-wikiis-an-entertaineris-a-hard-workermysecuritycameraprairielearn-user-contentfrom-mnrackmazedyndns-blogis-a-bulls-fanwritesthisblogfreemyipsimple-urlfrom-sdninjaneer-sitesreservdauthgear-stagingest-mon-blogueuris-into-gamesrice-labsxtooldevicebigscoots-stagingsakurawebis-an-anarchistoraclecloudappsdyndns-worksells-for-urhcloudfrom-dcfastvps-serverwpmucdnis-a-geekscrysecfrom-txis-into-cartoonsmodelscapetrycloudflarelocaltonetstreak-linkbalena-devicesfrom-njforgeblocksfreebox-oswebadorsitefrom-ncdoesntexisthobby-sitestreaklinkshomesecuritymacshipstaticownprovidertuleap-partnersdattorelaywphostedmailservequakeis-a-socialistservehalflifepivohostingdynuhostingquipelementsw-staticblitzdyndns-webfrom-deproject-studyis-not-certifiedhercules-devis-a-financialadvisoramazonlightsailservepicsis-a-greenloseyouripfrom-ilwithyoutubemwcloudnonprodwiredbladehostingdnsdojofrom-tnpixolinomyqnapcloudncloudstorageis-an-artisthostedpiis-a-landscaperauiusercontentoaiusercontenton-forgeis-a-conservativedreamhostersnet-freaksapps-1and1is-goneencoreapiwordsmithmcpcontentfastly-edgefrom-nesalesforcefrom-scdeployagentoraclegovcloudappsfrom-alis-a-lawyercechirevultrobjectsstufftoreadisa-geekddnsgeeklovableprojecttry-snowplowfrom-moblogsyteis-a-bookkeepernogmyforumravendbmyboxdeelementoredsaacficogoorinforgcomgobnatneteduidstoreorgcomnetintedudevnomepublorgcomneteduathgovtestscalculatorspaynowinfoquizzesresearchedcloudnsfunnelsassessmentsjscaleforcetmacltdorgmilcompronetgovbizpresseklogesrsccloudcustomfltusrcloude4corealmgovmunipdaspacecontentproxy9metacentrumdyndyndyndnsdynpagespages-researchitionoccustomercomymyspreadshopipv64diskussionsbereich4limacomrubgov2ixfirewall-gatewayddnssspdnsbarsykeymachinesquare7myhome-serverspeedpartnercommunity-proschuldockxenonconnectgünstigliefernbwcloud-os-instancedyndnssecmy-routerxn--gnstigliefern-wobin-butterl-o-g-i-nisteingeekin-dslin-berlinin-brbfuettertdasnetzleitungsenin-vpnlcube-serverdyn-ip24logoipdyn-berlinruhr-uni-bochum12hpgoipsrvdnsfruskygit-repossvn-reposinternet-dnsgünstigbestellenhome-webserverxn--gnstigbestellen-zvbbplacedheimdnscosidnswebspaceconfiglima-citydyndns1istmeinvirtualuserschulplattformmy-gatewayddnsseclebtimnetztest-iservmein-iservvirtual-userhome64iservschuletaifun-dnstraeumtgeradeschulserverdynamisches-dns123webseitednshomehs-heilbronndnsupdaterbssgraphicdwadpdwdaepeweaawapaafpfwfabwbpbacwcpcciwebuserapiobjectssites*teamseuazureawsapacont3r2lpuncldabymebravepanelshipongrokonampiservstglclcrmerpflypagesbarsythreadedstackvivenushoplocalcertlocalplayerbearbloglancertdraftbitgatewaywolkiedeno-stagingis-not-ais-a-goodbotdashvercelmocha-sandboxspaceappplatter-appreplitgithubpreviewworkersinbrowserdigicomputeevervaultis-ahrsndenoxmitmodxmyaddrstorageapipayloadgrebedocruncontainersreliantlabssmithboxstgstagelclstageloginlineis-a-fullstackcodepenreliantpreviewngrok-freeis-coolpagelemonstoragewebharemediatechlibp2pdiscoursecomyspreadshopstoreregbiz123hjemmesidefirmcoorgcomnetedugovsldorgmilcomwebgobartnetedugovtmorgpolcomsocartnetedugovassoagrondiscoodontk12medcuegyecpaabgengorgmilgalsaltulcomadmesmgobpubdocmonfindgnriouioproartlatvetnetfotedulojgovntrturibrbarxxxofficialbasechefprofmktgpsictechinfoarqtcontdentrrpppsiqgit-pagesritmedfieorgcomlibprieduaipgovriikmeactvsportorgmilcomscieunnetedugovnameinfopintouchtawktotawkmyspreadshoporgcomnomgobedu123miwebcomputeorgcomnetedugovbiznameinfocognito-idptransfer-webappeusc-de-east-1onjelasticnxaspdnsbarsydirectwpdeuxfleurstransurldogadoprvwcloudnsamazonwebservicesdnshomeuserpartycokoobinmkmspaceviewfidymyspreadshopalandkapsiikixn--hkkinen-5wacloudplatformhäkkinen123kotisivuidacorgmilcompronetedugovbiznameinforadioorgcomneteduusercocomexperts-comptablestmmyspreadshopgretaprdcomnomynhccifbxoshuissier-justicenotairesaeroportfreeboxoson-webavocatassoportgouvkdnschirurgiens-dentistes-en-franceavouesfbx-os123sitewebveterinairechirurgiens-dentistespharmacienchambagrimedecinfreebox-osdediboxgoupilexportmszicpyicpvicppleysheezypagesedugovcnpyorgcomcybllcpvtnetedugovtnxonlineschoolddnsdaemond6atcopanelorgnetplybotdashstackitkaasorgmilcomnetedugovbizmodltdorgcomedugovcoorgcomneteduappwriteacorgcomnetedugovcloudtranslateusercontentorgcomnetedumobiassoorgcomnetedugovbarsysimplesiteindorgmilcomgobneteduorgcomwebnetedugovguaminfonxhra教育敎育網絡网絡组織組織网络網络组织組织公司政府個人个人箇人ltdorgcomincneteduidvgovxn--uc0ay4axn--55qx5dxn--mk0axixn--io0a7ixn--uc0atvxn--zf0avxxn--lcvr32dxn--od0algxn--wcvs22dxn--gmqw5axn--od0aq3bxn--mxtq1mxn--ciqpnxn--tn0agxn--gmq050iorgmilcomgobnetedufngocdnappvoatixportiservwp2tempurlfreesitewpmudevlifedbmyfastgadgetcloudaccessjeleambahalfboltfastvpsemergenteasypanelopencraftizcombrendlynamefromrtpersoadultmedorgpolrelcomproartnetedufirminfoassoshopcoopgouvtmcomediahotelforumvideosportorgsexagrargameslakaseroticaerotikatozsdereklamcasino2000filmsuliinfoboltshopprivnewsszexcityutazasjogaszkonyveloingatlaneacaicogoormyᬩᬮᬶmilwebschnetkopbizzonedesaponpesxn--9tfkymyspreadshopgovmytabittabitorderravpageaccok12idforgnetgovmuniltdplcaccotttvorgcomnetmeca6g5gpgamubacaicniocoukuptverdruscsdelhiindorgmilcomwebnicfingenpronetintedugovresbizbiharbarsyinternetbusinessschooltravelsupabasealumnigujaratfirminfoaeropostbankcoopindevscloudnsno-ipbarsybarrell-of-knowledgebarrel-of-knowledgensupdategroks-thisdnsupdatefor-ourknowsitalldvrcammittwalddynamic-dnsv-infowebhopselfipdyndnshere-for-moreilovecollegemayfirstforumzcloudnsmittwaldservertypo3servergroks-thelumieusekd1cdndyndnsidisrawsainaueuapjpusstagemocksysdevicesclientcustreservdcustdevdisrecprodtestingcowzbeebyteutwenteboxfusebravepstmndedynngrokorgmilcomnomnetedugovqcxqzzbarsythingdustmailerpagemo-siemensrb-hostingfh-muenstergitbookbluebitecloudbeesusercontentnodeartterramindkiloappsforgerockdarklangresinstagingapigeebubbleb-datascryptedhypernodedappnodepantheonsitegitlabgithubkeeneticvirtualservercleverappshostyhostingon-riohere-appsedugitticketstelebitwixstudioon-k3sicp0icp12038ctfdjelehereqotolairbubbleappsmyaddrstolosmyrdbxwebflowdrive-platformbeagleboardhasura-applolipopdefinimavaporcloudmusicianwebflowtestazurecontainerresindevicereadthedocsloginlineeditorxmoonscalesandcatsbasicserversubscribepagewebthingsbrowsersafetymarkbeebyteappbitbucketidaccovistablogorgschnetgovxn--mgba3a4f16axn--mgba3a4fraarvanedgeايرانایرانjclaspeziapdudcefegelemeperetevebacanatavaparasabgagfgogrgpgalclblimfmrmcbmbvbfclcmcvcrcpcchlimifibicivipirisimncnbnanenrnpntnnolomobocoaogorosopotoptvtatctbtmtltotpusulunutpspapaqsvpvvvtvavvrtrsrprgrfrcrbrarorkrvstsssbscsmsispzczbzbozen-suedtirolmyspreadshopxn--bulsan-sdtirol-nsbxn--valledaoste-ebbtrentinoaltoadigetrentin-sued-tirolxn--forlcesena-c8axn--forl-cesena-fcbxn--bozen-sdtirol-2obtriestetrentinsuedtiroltrentino-s-tirollecceudineaostesienaparmaluccapaviagenoapaduaaostamonzaabruzzoternirietiturinmilanbozenlaziofermoleccocuneonuoropratola-speziavdataaligfvgpugmolcalcamlomumbsicpmnvenvaoedugovabrsarmaremrbastoslazibxosfirenzetrentinosüdtirolval-d-aostavalle-aostamessinacremonaravennatoscanatrentin-suedtirolbolognacalabriaurbinopesarofriuli-v-giuliaogliastraxn--valle-aoste-ebblaquilaandriatranibarlettasyncloudxn--valle-d-aoste-ehbaostavalleyvalled-aostatrentino-alto-adigevallee-d-aostexn--balsan-sdtirol-nsbpistoiasicilialucaniacataniaiserniaperugiabresciaveneziagorizialiguriaimperiabulsan-suedtirolbalsan-suedtirolbarlettatraniandriaxn--trentino-sdtirol-szbforlì-cesenatuscanyvallée-d-aostemantovavallée-aostecasertapiemontevalleaostaval-daostafriulivgiuliatrevisoforli-cesenavalléedaosteferrarapescaravald-aostatrentino-altoadigefriuli-vegiuliavallee-aostecarboniaiglesiastarantomediocampidanovalleedaostetrentinosud-tirolcampobassotrentinsüd-tiroltrentinosüd-tirolmonzabrianzatrentino-südtirolxn--trentino-sd-tirol-c3bpotenzacosenzavicenzaemiliaromagnavenicefrosinonemarchepordenonetrentinosued-tirolvaresemolisevalléeaostefriuli-veneziagiuliabasilicatalatinaanconasavonaveronamodenabiellabolzano-altoadigepugliafoggiaumbriatrentino-stirolgenovapadovamateranovararagusapiacenzatrentinostirolvalleeaostetempio-olbiasudsardegnatrentinsudtirolmassa-carrarafriuliveneziagiuliatrentinosuedtirolandria-barletta-tranitrapanixn--cesenaforl-i8amaceratacaltanissettaascoli-picenobrindisicarraramassacagliaririmininapolivibo-valentiachietibulsan-sudtirolbalsan-sudtiroltrentino-a-adigebulsanbalsaniglesiascarboniamilanotorinoteramodell-ogliastraarezzotrentinoalto-adigerovigotrentovenetoiglesias-carboniatrentino-sud-tirolaltoadigereggio-emiliareggio-calabriasardegnatranibarlettaandriapiedmontxn--sdtirol-n2amedio-campidanotrentino-süd-tirolfriuli-vgiuliafriuli-ve-giuliaromeennaromapisa32-b16-b64-blodiastibarineencomonaplesforlicesenailiadboxosalessandriasicilytrani-barletta-andriaxn--trentin-sdtirol-7vbpesarourbinotrentinsued-tirolcesena-forliforlìcesenaemilia-romagnamonzaebrianzaxn--trentinsdtirol-nsbtrentinos-tiroltrentinsüdtirolvalledaostaolbia-tempiocampidanomediovibovalentiasassarivalle-daostalombardysud-sardegnafriulivegiuliareggioemiliamonzaedellabrianzaalto-adigevercellitrentin-sudtiroltraniandriabarlettatrentino-sudtirolascolipicenobozen-südtirolfriulive-giuliaflorencexn--cesena-forl-mcbcarbonia-iglesiasaosta-valleycarrara-massadellogliastratrentinoa-adigexn--valleaoste-e7apesaro-urbinoxn--trentinosdtirol-7vbxn--trentin-sd-tirol-rzbxn--trentinsd-tirol-6vbtrani-andria-barlettatrentin-süd-tirolxn--trentinosd-tirol-rzbgrossetomonza-e-della-brianzasüdtirolreggiocalabriatrentinoaadigetrentin-südtirolverbano-cusio-ossolafriuliv-giuliaverbaniacampaniatrentino-aadigefriulivenezia-giuliasardiniaandriabarlettatranibarletta-trani-andriacatanzarooristanourbino-pesarocesena-forlìvalle-d-aostacampidano-medio123homepagesiracusatempioolbiasuedtirollombardiaavellinocesenaforlìtrentinofriuli-venezia-giuliabozen-sudtirolandria-trani-barlettabulsan-südtirolbalsan-südtirolmonza-brianzabolzanotrentino-sued-tirolbellunosalernolivornocrotonesondriodnshometrentinsud-tirolmassacarraratrentin-sud-tiroltrentino-suedtirolviterbobergamocesenaforliolbiatempiopalermobeneventoagrigentoofcoorgnetfmaitvphdengorgmilcomschnetedugovperagrikanieasukehandachitatokaiaisaikonanoharuamaobuhigashiuraowariasahiinuyamatobishimaiwakurashitarainazawatoyonegamagorimihamatoyotataharakariyayatomioguchikomakimiyoshinishiotokonamekiyosuchiryutoyohashiokazakiisshikikasugaikotakiratoeianjotogofusosetohazutsushimashinshirotakahamanisshinshikatsuhekinantoyokawaichinomiyatoyoakeodateogataakitaikawakyowahonjoogayurihonjonoshirokamiokakatagamimitanegojomeyokotekosakadaisenkazunonikahohonjyomoriyoshimisatohappoukamikoanihachirogatahigashinarusesembokufujisatokitaakitaitayanagiowanitakkomutsutsurutahirosakigonoheoirasetowadamisawanohejiaomorishingohiranairokunohehashikamitsugarushichinohehachinohenakadomarisannohekuroishisakaeisumiasahiotakiinzaiabikomatsudoyachiyomutsuzawakujukuriomigawakashiwatoganemihamanaritasakuranagaramobarahanamigawachoshishiroichoseikozakishisuikatorimidorichonankyonanfuttsuonjukufunabashinagareyamanodasosatakochuotohnoshourayasukimitsuyokaichibayotsukaidosodegauratateyamakamagayayokoshibahikariyachimatakatsuuratomisatokisarazukamogawaichikawanarashinoichinomiyashimofusaminamibososhirakoichiharaoamishirasatoikatahonaiainansaijoseiyoiyoozuuwajimaniihamanamikatamasakiuchikokihokutobetoonshikokuchuomatsuyamaimabarikamijimakumakogenyawatahamamatsunosabaeikedaobamasakaifukuiohionotsurugamihamawakasaminamiechizeneiheijikatsuyamatakahamaechizensoedaukihaomutaokawanishiogoribuzenonojosueumiokiotochikugosasagurisaigawamizumakishinyoshitomikurumekurateyamadakasuganakamamiyamanogatatakatahakataiizukakawaratagawakasuyaashiyainatsukimunakataminamitsuikishonaikurogifukuchikeisenhigashimiyakoshinguyukuhashiokagakiyamekogaongausuikahotohochuotoyotsumiyawakadazaifuhisayamatachiaraiyanagawanakagawahirokawachikujochikushinochikuhochikuzennamieotamaokumashowateneiiwakikoorinangoononishigoshimogoomotegomishimafukushimaasakawakagamiishishirakawaiitatefutabahiratayugawahanawakitakatakawamatakunimiyabukibandaihigashihironoyamatomiharuyamatsuriaizubangedatesomaaizuwakamatsuyanaizuaizumisatonishiaizuizumizakikitashiobarataishinkaneyamakoriyamainawashirotanagurafurudonosamegawasukagawaishikawatamakawaikedaogakitaruiginanenahashimahichisonakatsugawaibigawashirakawamizunamiminokamomitakekawauesekigaharatomikasakahogikitagatayamagatatajimianpachimotosuyaotsukakamigaharahidakanisekitokigujominogodoyorogifukasamatsutakayamawanouchihigashishirakawakasaharashimonitatsumagoichiyodakannakanrashowameiwakiryuotaoratomiokafujiokaitakuranaganoharahigashiagatsumatakasakishibukawaminakamikatashinatsukiyonokawabanumataannakaoizumimidorishintoisesakiuenoyoshiokakusatsutakayamanakanojonanmokutamamuratatebayashimaebashiotakekaitadaiwahongofuchukuietajimashobaramiharahatsukaichihigashihiroshimamiyoshikumanokurenakasakaseraseranishiasaminamifukuyamashinichionomichiosakikamijimajinsekikogentakeharaotobenanaeikedatohmaozoraobiraabirakyowaeniwataikibibaisharirebunerimohiroooketootarupippunishiokoppechitosefurubirahakodateshiranukakitahiroshimakushiroobihironanporoiwamizawaniikappukunneppufukushimanakasatsunaitoyourakuromatsunaiakabirakamisunagawashibechaurakawakamifuranonakatombetsuasahikawashimokawakayabeokoppebiratoriabashirisaromaatsumanumatahidakabifukamukawamikasahorokanaitoyotomisarufutsuhigashikawaishikarikitamiyoichiesashiiwanaitomariminamifuranoakkeshifuranotoyakoyakumootoineppushikaoishiraoinemuronayorohaboroashorobihororishirifujiutashinaihokutotakasuebetsuurausuassabukikonaishimamakinaiedatetoyabieinikiesanuryuoumuteshikagarikubetsuashibetsukimobetsuaibetsutobetsusobetsuembetsushimizuchippubetsurishirihokuryuhoronobeshintokutsubetsushibetsuhonbetsumombetsutsukigatakuriyamakoshimizushiriuchikutchanmurorannoboribetsukamishihorowassamushinshinotsukembuchiwakkanaikamoenaikiyosatotakinoueshikabesunagawafukagawanakagawatakikawakamikawahigashikagurahamatonbetsumatsumaemoseushirankoshishakotanimakanemashikeotofuketomakomaisandatambaitamiawajikasaiasagoshisoonoakoyashirotoyookaminamiawajiinagawafukusakitakasagokamigorikasugaharimayokawaashiyahimejiakashitaishiaogakisannantakinosumototakarazukanishinomiyashingugoshikinishiwakiyokatakaaioimikisayoyabukawanishiamagasakisasayamashinonsenkakogawaichikawakamikawatatsunotsukubaiwamaogawaasahisakaitokaioaraiitakobandodaigosuifuinaamikasumigaurakashimaomitamayachiyoshimodatetomobetoridehitachinakainashikisakuragawakasamayawaramoriyahitachiomiyanamegatayamagatahitachikamisuushikutakahagiibarakitonekoganakasowayukimihojosomitoryugasakishimotsumafujishirotsuchiurachikuseihitachiotashirosatotamatsukuriuchiharashikahakuinanaotsubatawajimakahokukawakitatsurugikaganominotosuzuuchinadakomatsuanamizunakanotohakusannonoichikanazawaiwateshiwafudaikawaimoriokaofunatohanamakikuzumakikitakamininohekunoheyamadayahabasumitaichinosekitanohatahiraizumirikuzentakatajobojiotsuchihironomiyakoiwaizumikarumaiichinohenodakujitonooshushizukuishifujisawamizusawakamaishikanegasakimannoutazukotohiraayagawazentsujihigashikagawauchinomikanonjisanukimarugamemitoyotakamatsutadotsunaoshimatonoshoakuneamamiizumihiokiyusuikinkoisasookouyamanakatanekagoshimakanoyaisenkawanabeminamitanemakurazakitarumizunishinoomotematsumotosatsumasendaioimatsudaayaseebinamiurazushinakaiodawaraiseharasagamiharahakoneaikawakaiseiatsugitsukuihadanoyamatoyamakitazamaoisochigasakininomiyayokosukakamakuraminamiashigarafujisawasamukawakiyokawahiratsukayugawaraokawaumajikochitsunootoyoakiinonishitosayasudahidakamiharasakawaniyodogawahigashitsunokagamigeiseisusakiotsukinaharisukumomurototosakamiochitoyotosashimizumotoyamanankokunakamurakitagawayusuharaogunichoyoukiasoutoozugyokutoamakusamifunetakamoriyamagaminamataminamiogunikikuchisumotoyamatonagasumashikiaraokumamotokamiamakusanishiharayatsushiroayabeseikasakyoideineujinakagyokameokakyotangokyotanabekyotambaminamiyamashiroyamashinatanabeyawatawazukaminaminantanmiyazuhigashiyamafukuchiyamakitamukokamojoyokizumaizuruujitawaraoyamazakinagaokakyokumiyamakawagoeinabeshimameiwaasahitaikiudonoisetsukisosakikuwanamihamamiyamasuzukatamakimisuginabarikumanokomonominamiisewataraitobakiwatakikihotadomatsusakayokkaichikameyamaureshinoishinomakishichikashukuohirataiwaosakizaohigashimatsushimashikamaiwanumashibataogawaraonagawakawasakiseminemarumoriminamisanrikukakudamuratawakuyatomiyanatoriwataritagajomisatotomekamirifushiroishimatsushimayamamotoshiogamafurukawahyugaebinotsunosaitoayakushimanobeokakitauramiyazakitakazakigokaseshiibamimatashintomikunitomikitakatakobayashikawaminamitakaharukijotakanabemiyakonojonishimeranichinankitagawakadogawamorotsukakisofukushimaminamimakisakaeobuseikedaogawamiasaokayaasahiotakiotarichinoinaomichikumakomaganechikuhokukaruizawayasuokaooshikaikusakaminamiaikitogakushimatsukawakawakamitateshinatakamorikitaaikishiojirimiyadahakubaiizunaiijimaiiyamamiyotasuzakayasakatoguraookuwanagawaminowahirayayamagataminamiminowafujimiomachisakakitakaginaganonakanosakuhokomoronagisoshinanomachiwadauedaiidaharasuwatomiachiaokianankisosakunozawaonsenagematsutakayamashimosuwamatsumotoyamanouchinakagawamochizukiazuminotatsunoobamaomuraseihiunzenosetofutsuikichijiwanagasakiisahayahasamisaikaikawatanasasebohiradokuchinotsugototogitsutsushimashimabarashinkamigotomatsuurayamazoekashibaikomakawaitenrioyodosangokoryoudaojiikarugayamatokoriyamatenkawakatsuragikurotakikawakamimiyakemitsuetakatorikamikitayamayamatotakadahegurishinjokanmakisakuraitawaramotogoseoudanarasoniandokawanishishimoichihigashiyoshinokashiharashimokitayamanosegawayoshinomintsivorytopazsakuragehirnsumomoaseinetopalmail-boxmokurenyoitamuikaojiyagosensanjoaganomyokoseiroagaomishibataniigatanagaokamurakamiuonumayuzawakariwatagamitainaitsunanminamiuonumatochioyahikojoetsuseiroukamosadoizumozakitokamachiitoigawasekikawakashiwazakitsubamemitsukekokonoesaikiusukibeppuusahimeshimakunisakihasamataketatsukumihitaoitahijikusuyufukujukamitsuebungoonobungotakadaibaraniimibizentsuyamaokayamakasaokahayashimayakagemaniwaakaiwamisakishinjotamanotakahashikibichuowakesojanagishookumenannishiawakurakurashikiasakuchisetouchikagaminosatoshotomigusukunakagusukuyaeseizenaurumaiheyaaguniogiminanjokinminamidaitokitanakagusukuyonaguniokinawaishigakikunigamiurasoekadenataramahiraraginozataketomishimojizamamitonakiitomanhigashimotobuyonabarugushikamionnanahanagohaebarukumejimakitadaitonakijinnishiharayomitanginowantokashikiishikawaikedasuitaminohizuminishisakaikananabenodaitoosakasayamayaokishiwadatadaokakaizukatondabayashichihayaakasakakumatorikadomasayamahigashiosakashijonawatehirakatataishimisakitajirihannansennankatanotoyonominatosettsuhigashiyodogawaibarakinosekitachuohigashisumiyoshifujiiderakashiwaraizumiotsutoyonakamatsubaramoriguchiizumisanoshimamototakatsukineyagawahabikinotakaishikawachinaganoyoshinogarikamiminearitaouchiimarihizenogikashimaariakekiyamafukudomikitagatakitahataomachigenkaikanzakinishiaritakyuragisagataratosutakushiroishikaratsuhamatamakouhokukawagoeyoshidasatteogoseirumaasakaurawaogawaniizaomiyayoriiotakishikihonjooganohannohanyuinasaitamaokegawaarakawayoshikawayokozehasudasayamahidakafukayachichibuiwatsukiryokamiyoshimikamiizumifujimiwarabiranzanmiyoshiminanoyashiosakadosugitomisatohigashichichibutodasokakukiyonokazoshiraokakasukabekounosukawajimatsurugashimamiyashirokitamotohatoyamamoroyamahatogayakumagayakawaguchinagatorokamisatomatsubushinamegawatokigawakamikawafujiminohigashimatsuyamakoshigayatokorozawas3isk01isk02ryuohkoseikonanaishorittotakashimamaibarahikonetorahimenishiazaikokagamokotoyasuotsukusatsunagahamamoriyamatoyosatotakatsukinotogawaomihachimanhigashiomiakagiunnanizumogotsuamayatsukakakinokimatsuehamadamasudahikawahikimiokuizumoyasugiyakumomisatotamayuohdahigashiizumookinoshimanishinoshimatsuwanoshimaneshimadafujiedayoshidashimodagotembaiwataatamikosaiyaizuitoizumishimahaibaramakinoharaomaezakikawanehonkannamisusonohigashiizufukuroinumazukawazufujiaraishizuokahamamatsushimizuizunokunimatsuzakimorimachiminamiizunishiizukikugawakakegawafujikawafujinomiyaujiietsugaoyamayaitaohiranikkoashikagakuroisokanumasakurashioyakarasuyamamotegiichikaikaminokawatochigihagamokanogisanobatonasumibunasushiobaranishikatautsunomiyaiwafunemashikoshimotsukeohtawaratakanezawaitanokomatsushimatokushimaichibaminamiaizumiwajikikainanmiyoshinarutomimamugiananmatsushigesanagochishishikuinakagawamachidachiyodakomaefussainagitaitochofufuchuomeotahigashiyamatotoshimaokutamaaogashimakodairaedogawaarakawahachiojishinagawatachikawashibuyasuginamihinodekiyosesumidaoshimanerimamitakahamuraadachinakanomizuhobunkyomegurominatokoganeihigashikurumekokubunjihigashimurayamamusashimurayamatamakitahinochuokotokatsushikakouzushimaogasawaraakishimakunitachishinjukusetagayamusashinohachijoitabashiakirunohinoharachizunanbukotouramisasawakasayonagokogehinoyazutottorinichinansakaiminatokawaharaoyabetairainamiasahinantoimizufuchutakaokakurobeyamadajohanatoyamatonaminyuzenfunahashinakaniikawanamerikawaunazukitogahimiuozufukumitsutateyamakamiichiiwadearidayuasainamitaijikatsuragiaridagawatanabemihamahidakakainankiminomisatoshingushirahamakamitondayurakozakoyagobokitayamawakayamakudoyamahashimotokushimotokozagawahirogawakinokawanachikatsuurarsuseroeoishidasagaeoguniasahinagaitendonanyoobanazawanishikawasakataohkuratozawamikawamamurogawayamagatafunagatatakahatashonaishinjokahokuiideyuzakawanishitsuruokakaminoyamayamanobeshiratakamurayamanakayamakaneyamahigashineyonezawasakegawamitouubeyuuabushimonosekitabuseoshimatoyotaiwakunihikarishunannagatohagihofukudamatsutokuyamashowadoshitsurunanbukoshukaiminami-alpsnirasakikosugeotsukioshinohokutominobuyamanashifuefukichuokofuichikawamisatoyamanakakonakamichitabayamanishikatsuranarusawafujikawahayakawafujiyoshidafujikawaguchikouenohara長野京都岐阜大阪三重群馬千葉滋賀佐賀奈良adednelgaccogogror秋田愛知高知埼玉沖縄栃木熊本岩手青森山梨新潟島根鳥取長崎香川宮城石川大分宮崎茨城山口兵庫山形徳島広島福島福岡岡山富山静岡愛媛福井東京xn--4it168dhatenadiaryxn--vgu402ckawaiishophatenablogcocottenamaste北海道penneehimeiwateversestabachibashigagonnagunmapermahaccaakitaosakauh-ohblushkochiaichifukuikuroncapooitigohyogotokyokyotopunyuthickcheap0t00g00j0mie2-ddaapyawjg0amfemsubxiiboomoobutchueekpgwrgrherskrboyrdyupperunderflierchipsmydnsheavyangryhippygirlyrulez神奈川鹿児島和歌山bambinaxn--nit225kokayamasaitamaxn--k7yn95exn--1lqs03nsapporoparasitelolipopmcxn--efvn9sniigatafukuokatokushimafukushimahiroshimakagoshimafakefurokinawaxn--8pvr4ucoolblogxn--0trq7p7nnkawasakinagasakimiyazakichilloutxn--8ltr62kxn--klty5xpeeweezombiecutegirlxn--rny31hxn--uuwu58axn--ntso0iqx3axn--djrs72d6uytoyamanikitanyantakagawamimozanagoyaboyfriendxn--2m4a15egreaterchowderegoismyamagatafashionstorexn--elqq16hxn--pssu33lsendaimiyagixn--rht27zpecoriaomorisaloonwatsonvivianxn--djty4knobushipigboatnaganopinokoxn--f6qx53asadistvelvetsecretxn--5js045dchicappayamanashiibarakidigickgirlfriendxn--1lqs71dmongolianxn--c3s14mxn--qqqt11mtochigixn--5rtq34kparallelo0o0mondkobesagabonadecaoitanarafoolkilldecimainhiholomosblokilociaoundopupugifutankcrapflopnooroopsmodsholyjeezstripperpepperbittershizuokaxn--rht3dkitakyushureadymadeicurusversusmatrixxn--rht61ehungryfloppygloomycrankyhandcraftedlittlestarxn--klt787dxn--kltx9awhitesnowsunnydaytottorilovepoptheshopbuyshopxn--5rtp49cxn--d5qv7z876cwebaccelxn--kbrq7oxn--4pvxsxn--1ctwolovesickkumamotocatfoodxn--tor131oyokohamawakayamatonkotsuxn--ehqz56nxn--uist22hxn--6btw5axn--kltp7dyamaguchifrenchkisspussycatxn--4it797kxn--uisz3gbabybluexn--zbx025dnetgamersxn--7t0a264ckanagawaxn--6orx2rishikawaxn--ntsq17ghalfmoonschoolbusjellybeanxn--mkru45iusercontentlolitapunkxn--32vp30hsakurastoragehokkaidoshimanecandypopbabymilksupersaleweblikeraindropbackdropwebsozaikikirarahateblodaynightmeneacsccogoormobiinfoaefjusfsxxorgmilcomnetedugovorgcomnetedugovbizinfotmprdorgmilcomnomedugovassnotairespresseassocoopgouvveterinairemedecinpharmaciensorgnetedugovtraorgcomedurepgovipdiskmeneperekgacscaiiocogoitoresmshsseoulbusanulsandaeguc01milvkizzommvchungnamjeonnamjeonbukeliv-dnsgyeonggic-omjejueliv-cdnincheondaejeongangwongyeongbukgwangjuchungbukgyeongnameliv-apicoeduindorgcomembnetedugovorgmilcomnetedugovjcloudorgcomnetintedugovperbnrinfocooyorgcomnetedugovethipfscanvamypepethw3sstorachafaablekeeneticjoinmcinbrowserdwebcyonfrmrnftstoragemyfritzaemewphlxspheronachotelltdorgcomwebsocschngonetintedugrpgovassnomgacsccoorgnetedugovbizinfo123websiteidorgmilcomasnnetedugovconfidmedorgcomplcschnetedugovaccoorgnetgovpresstmassoirseproxaccosoundcasthoptocraftvp4c66orgnetedugovitsxwxmcdirmyboxbarsyedgestacksynologylogintoopencloudnohostwebhopdiskstationi234tcp4hoocgroknoipprivmydsddnsdnsforlohmustransipdscloudfilegear-sgbrasiliafilegearusercontentframerbarsybarsyonlinecoprdorgmilcomnomedugovinforgcomnetedugovnameacprorgcomartnetedugovpresseinfoassoinstgouvorgnycedugovbarsydscloudjuorgcomnetedugovminisiteaccoororgcomnetgovorgmilcompronetintedugovbizmuseumnameinfoaerocoopaccoorgcomnetintedugovbizcooporgcomgobneteduorgmilcomnetedugovbiznameaccoorgmilneteduadvgovcoorgcomnetaltgovforgotherhiskeeneticispmanagernomassoprod5476132eastasiacentraluswesteuropewestus2eastus2pnortheurope-01newzealandnorth-01southindia-01southcentralus2-01norwaywest-01eastus2-01westus2-01australiaeast-01italynorth-01israelnorthwest-01swedencentral-01westeurope-01centraluseuap-01taiwannorthwest-01uaecentral-01northcentralusstage-01israelcentral-01mexicocentral-01canadacentral-01austriaeast-01germanywestcentral-01francecentral-01ukwest-01denmarkeast-01polandcentral-01eastus-01westus-01swedensouth-01eastus3-01westus3-01brazilsouth-01centralus-01francesouth-01australiacentral-01westindia-01uaenorth-01jioindiacentral-01canadaeast-01belgiumcentral-01spaincentral-01koreacentral-01chilecentral-01qatarcentral-01westcentralus-01eastus2euap-01norwayeast-01southafricanorth-01brazilsoutheast-01germanynorth-01switzerlandnorth-01switzerlandwest-01japanwest-01southafricawest-01japaneast-01eastasia-01indiasouthcentral-01taiwannorth-01centralindia-01uksouth-01southcentralus-01northcentralus-01eastasiastage-01indonesiacentral-01australiacentral2-01australiasoutheast-01malaysiawest-01koreasouth-01southeastasia-01southeastus5-01northeastus5-01jioindiawest-01rucdnwest1-usfra1-desandboxjls-sto1jls-sto3jls-sto2aglobalabglobalsslmapprodfreetlsmapvpslon-1lon-2ny-1fr-1sg-1ny-2paassnwebpaashostingjelasticnordeste-idcsocuserpagescwebfileblobservicebuscoreatlricnjsjelasticwebsitestoragesezagbinruhuukjptsmyspreadshopmynetnameakamaiorigin-stagingfrom-coipv64dynv6cdn77serveblogadobeaemcloudhicamsprytdnsupno-ipownipbg5de5ovhicpfirewall-gatewaysytesmypsxbarsyusgovcloudapimyamazemyradwebakamaihdsaveincloudfastlylbfrom-lasubsc-paysquare7in-the-bandblackbaudcdnhomelinuxoninfernoctfcloudservebbsdns-dynamiccloudfrontakamai-stagingipifonyham-radio-opsenseeringclickrisingcommunity-profrom-nylocalcertgrafana-devedgesuite-stagingcloudflareanycasteating-organicatlassian-devmydattofeste-iplocaltotorprojectknx-serveredgekeycloudflareglobalcloudyclustercasacamserveftpakamaized-stagingakamaiorigindns-cloudmyeffectboomlabotdashbuyshousestwmailhetemlazure-mobilein-dslthruhereredirectmedynuddnsbouncemesupabaseluyanicloudappakamaicloudfunctionsdebiannhlfanpgafanstatic-accessin-vpnmysynologymafeloappudohomeftptrafficmanagersiteleafseidatmemsetcloudflarecloudaccesskeyword-onazure-apiis-a-chefdoes-itgets-itwebhopselfiphomeipkicks-assedgesuitewindowsserver-ontunnelmolemydissentscrapper-sitecloudflarecnuni5srcfggffiobbzabchrsndenodynuopikddnsvpndnsakadnselastxkinghostvps-hostfastlyhomeunixazureedgeshopselectdontexistmyfritzcloudjiffyalwaysdatasells-itsquaresbroke-itazurefddattolocalat-band-campmeinforumfamilydsentrypagesazurestaticappsdefinimabplaceddnsaliasdynaliasnow-dnsblogdnsroutingthecloudendofinternetdsmynasakamaiedgemymediapcadobeio-staticakamaiedge-stagingakamaihd-stagingddns-ipprivatizehealthinsurancelive-onkrellianschokokeksmassivegridmysecuritycamerarackmazeserveminecraftfrom-azis-a-geekakamaizedmoonscaleoffice-on-theusgovtrafficmanageradobeioruntimeedgekey-stagingreserve-onlinechannelsdvrdnsdojousgovcloudappcdn77-sslapps-1and1podzoneazurewebsitesdynathomescaleforceyandexcloudvusercontentisa-geekcdn-edgescoaemalcesappwriteazimuthtlonarvobuiltwithrocketnoticeablestorecomwebrecnetperotherfirminfoartslgdloncogoiltdorgmilcolcomplcschgenngonetedugovbiznamefirmmobiacincoorgmilcomnomwebgobnetintedubizinfodyncomyspreadshopdemongovtransurl123websitehosting-clusterkhplaycistrongsnesosvalervålerxn--vler-qoaossandeheroysandeherøybøboheroyherøyxn--hery-iraxn--b-5gavalerbøboxn--b-5gasandesandexn--hery-iraxn--vler-qoavålerhåreålaahavaofsfvfhlolnlalrlhmfmtmahcostntbuåstrmreigersundmyspreadshopgálsáeidsvolltingvollgildeskalflorøvadsøvardøvanylvenxn--bhccavuotna-k7astrandaxn--kvnangen-k0axn--sknland-fxaxn--mosjen-eyarakkestadhyllestadnannestadvevelstadvaapstenordre-landsondre-landsøndre-landtjieltexn--vrggt-xqadsør-aurdalsor-aurdalheradstordmoldefordeførdeseljefedjeryggehemnexn--krehamn-dxasognegranesøgnebrynetjomevallebykletokkegiskedovretjømehobølvoldasaudatolgasømnaviknadønnasomnadonnatranafrananesnaraumasmolatrænafrænalesjasmølaørstaorstahitrafloraaukraloppafrøyarissasnasahalsagalsaromsaraisaráisafroyasnåsagronghobolfjelltydalårdalardalaskimharamkraanghkekråanghkesorumbarumhurumbærumsørummodumsálátbálátfrognbjugnvåganvagangulenskienløtenlotenstrynvefsnxn--merker-kuaskaunsveiobømlobomloskjåkvardoflorovadsosalatbalatsálatklæbuklabuselbubarduulvikskjakklepprisørxn--nttery-byaeflåeidflahofmilgolholsellomskifetvikdepvgsfhsaskerrisorhamarasnesåsnesrørosrorosxn--slat-5namasoynaroyvaroyluroydyroyaskoyradoyandoyrodoymeloyradøyandøyrødøymeløyaskøylurøydyrøymåsøyværøynærøyhoylandethøylandetdivtasvuodnalørenskoglorenskognesoddtangenxn--tjme-hraxn--smla-hraxn--stjrdal-s1aunjargalillehammerunjárgaxn--hamary-fyadavvenjargaxn--bearalvhki-y4a123hjemmesidegjerdrumxn--brnnysund-m8acxn--tnsberg-q1axn--mlatvuopmi-s4axn--snsa-roaxn--skierv-utaxn--brum-voatysfjordkvafjordeidfjordkvæfjordsongdalenmjondalenmjøndalenxn--gls-elackragerogáŋgaviikagangaviikasørreisasorreisasør-varangersor-varangerxn--risr-iraskiervaxn--frna-woaxn--trna-woakvinesdalleksvikleirvikrøyrvikroyrviksvelvikvenneslaevje-og-hornnessandnessjøenmarnardalvindafjordsandefjordenebakksnillfjordullensvangxn--trany-yuabrønnøysundnamsskoganaustevollxn--stjrdalshalsen-sqbnord-aurdalnord-frontrøgstadtrogstadgrimstadflakstadgjerstadxn--sandy-yuaxn--leagaviika-52bnore-og-uvdalvegarsheixn--rlingen-mxaxn--ggaviika-8ya47hvegårsheikarlsoykvitsoymasfjordenhamaroyinderoyosteroydavvenjárgasauheradguovdageaidnuxn--vre-eiker-k8abronnoysiellakkrødsheradkrodsheradkvinnheradbrønnøyxn--mtta-vrjjat-k7afxn--lrenskog-54akvitsøyvárggátkarlsøyosterøyinderøyhamarøybronnoysundxn--aurskog-hland-jnbbahccavuotnabáhccavuotnagiehtavuoatnastor-elvdalmidtre-gauldalxn--gildeskl-g0akarasjokevenassixn--bievt-0qaxn--yer-znalebesbynessebyxn--hbmer-xqamalselvmålselvxn--unjrga-rtamøre-og-romsdalmore-og-romsdalhareidmelandørlandorlandstrandålgårdsolundalgardafjordåfjorddielddanuorrikautokeinoxn--stre-toten-zcbskodjeaejriestangeliernebamblestokkefauskesnåasesnaasekongsvingerlangevagberlevagxn--flor-jrahattfjelldalostre-totenøstre-totenvestfoldxn--mely-iraálaheadjualaheadjunordreisaxn--troms-zuaxn--lgrd-poacporsangerflatangerstavangerleikangerbremangersamnangergieldakarasjohkaxn--rdy-0nabfrostautsirasnoasatromsaxn--sr-aurdal-l8aflekkefjordjølsterjolsteraremarkhedmarknååmesjevuemienaamesjevuemiexn--vard-jrarollagmeråkermerakerorskogørskogxn--bdddj-mrabdákŋoluoktaxn--osyro-wuaaknoluoktatrysilskjervøymandaljondalbindalrindalmeldalsuldalorkdalsigdalalvdallærdalhurdalsirdalverdallerdallardaloppdalåseralaseralhadselkragerødivttasvuotnaoverhallasteinkjerxn--hnefoss-q1askedsmokorsettromsøxn--dyry-iravestre-totenmuseumxn--sandnessjen-ogbrahkkeravjufylkesbiblbájddarbajddarxn--laheadju-7yarennesøyxn--koluokta-7ya57hxn--hgebostad-g3aleirfjordstorfjordbalsfjordbåtsfjordbatsfjordmuosátbievátloabátkárášjohkanøtterøyxn--mjndalen-64anordkappláhppilahppialstahaugsiljanverranrøykenroykenhaldenlyngenbergenhortenhønefosshonefosstroandinbeiarnvarggatosoyroosøyrotromsoidrettmuosatbievatruovatloabatvoagattynsetnessetxn--indery-fyaskánitskanitraholtråholtxn--ystre-slidre-ujbandebusarpsborgbearduxn--karlsy-fyahordalandjorpelandjørpelanddeatnuringsakersør-odalsor-odalxn--slt-elabringerikeaudnedalnittedalnissedalhemsedalslattumsurnadalxn--blt-elabelverumstjørdalnaustdalhjartdalgjøvikfyresdalhasviknarviklarvikgjovikmalvikgamviklenvikporsgrunnstjordalengerdaldrobakdrøbakxn--msy-ula0hvestvagoyxn--vgan-qoaxn--ryken-vuaxn--lten-graxn--stfold-9xaxn--hpmir-xqaxn--lury-iramálatvuopmimalatvuopmitysværkirkenesbirkenesmoskenesbáidárxn--fjord-lraxn--rdal-poabahcavuotnabáhcavuotnaxn--frde-gralindåsbearalvahkixn--hobl-iraráhkkerávjuxn--loabt-0qavågåáltábodøsundlundraderådeetnetimeholeauregrueoddavagavegaranatanaarnasolasulaaltalekafusavangbergkvamåmliamlibokntinnroangranosenoslobodorøstroststatåmotamotivguprivøyeroyerliermossvossxn--nvuotna-hwalusterlunnermarkerhábmerhabmerhvalerfjalerxn--rholt-mratysvarbaidarfitjargaularhápmirhapmirmelhusfosnesøksnesoksnestysneshemnesevenesflesbergeidsbergtonsbergtønsberglindasxn--sndre-land-0cbnamsosxn--srum-graøystre-slidreoystre-slidrevestre-slidretrondheimbalestrandxn--langevg-jxaaustrheimxn--skjk-soavagsoyaveroysandoykarmoyfinnoytranoyvestbytranbysykkylvenxn--hyanger-q1aspjelkavikandasuoloxn--fl-ziaxn--drbak-wuastathellexn--sr-varanger-ggbtelemarkxn--bhcavuotna-s4axn--porsgu-sta26fčáhcesuolocahcesuoloakrehamnåkrehamnsandøykarmøyfinnøytranøyvågsøyaverøynamdalseidxn--lesund-huabadaddjaxn--vegrshei-c0axn--btsfjord-9zagildeskålporsanguxn--trgstad-r1anávuotnanavuotnahammerfestxn--sgne-graxn--brnny-wuacibestadharstadnarviikaevenáššivestnesgjemnessandnesagdenesrennesoyxn--avery-yuaxn--tysvr-vrabearalváhkikongsbergspydebergrandabergxn--andy-iradavvesiidaxn--krdsherad-m8aporsáŋgufredrikstadbjerkreimringeburennebuaurskog-holandnotteroyxn--vgsy-qoa0jxn--rmskog-byaskierváivelandbyglandfrolandaurlandforsandxn--bjddar-ptamidsundålesundalesundfetsundfarsundovre-eikerøvre-eikerakershusxn--moreke-juasørfoldøstfoldostfoldsorfoldhøyangerhoyangerlevangerorkangertanangerxn--vestvgy-ixa6olillesandulsteinxn--rennesy-v1agranvinskjervoyxn--klbu-woalavagisxn--h-2faxn--ryrvik-byakafjordkåfjordseljordfolkebiblxn--gjvik-wuajevnakerxn--kfjord-iuabudejjuxn--kranghke-b0axn--davvenjrga-y4axn--rland-uuaxn--ldingen-q1axn--mlselv-iuaxn--rady-iraxn--linds-prabrumunddalxn--ygarden-p1amo-i-ranaeidskogrømskogromskoghjelmelandxn--finny-yuaxn--sr-odal-q1axn--skjervy-v1aballangenkvanangenkvænangengratangenxn--hmmrfeasta-s4acvossevangensuohkanxn--rde-ulaxn--mli-tlaxn--ksnes-uuanordlandskanlandskånlandsortlandfuoiskuxn--rros-graxn--hcesuolo-7ya35bxn--eveni-0qa01gagaivuotnagáivuotnaxn--seral-lradrammenmodalenmosjoenjan-mayentorskensteigengloppenxn--snes-poamatta-varjjatxn--sr-fron-q1aomasvuotnajessheimbådåddjåxn--krager-gyaxn--kvfjord-nxaxn--asky-iraxn--snase-nraxn--bidr-5nacholtålenxn--vads-jraxn--jlster-byamosjøenxn--rst-0nastavernxn--ostery-fyaxn--oppegrd-ixaxn--sknit-yqaxn--risa-5naoppegårdskiptvetrendalenholtalenxn--mot-tlaxn--lhppi-xqaxn--holtlen-hxaxn--srreisa-q1akopervikxn--muost-0qaxn--bmlo-grahokksundkvalsundegersundxn--karmy-yuaullensakerxn--hylandet-54axn--kvitsy-fyaxn--bod-2nalangevågberlevågkristiansandxn--rsta-frahornindalstjørdalshalsenstjordalshalsensandnessjoenhámmárfeastaxn--lrdal-srasør-fronsor-fronnord-odalkristiansundmátta-várjjatvestvågøynesoddennotoddenbuskerudøygardenoygardensalangenlavangenralingenrælingenlodingenlødingenleaŋgaviikalaakesvuemieleangaviikauenorgexn--srfold-byaaskvollxn--rskog-uuaxn--nry-yla5gxn--vry-yla5ghammarfeastaxn--rhkkervju-01afxn--givuotna-8yakommunekrokstadelvanedre-eikerhagebostadhægebostadxn--berlevg-jxakviteseidxn--s-1faxn--l-1faxn--nmesjevuemie-tcbafuosskomoårekemoarekexn--lt-liacxn--jrpeland-54asvalbardoppegardholmestrandtvedestrandsogndalsokndalarendalsunndalfolldalxn--krjohka-hwab49jlyngdaletnedalnorddalsaltdalgausdalskedsmovaksdalgjesdalstordalxn--frya-hraaarbortedrangedalxn--smna-graaurskog-hølandxn--vg-yiabtjeldsundhaugesundlindesnesxn--mre-og-romsdal-qqbxn--dnna-gradyntmpheremerseineshacknetenterprisecloudmineaccomaorimāoriorgmilcriiwigennetschoolhealthkiwigovtgeekxn--mori-qsacloudnsparliamentcomedorgcompronetedugovmuseumwebsitekinservicebarsywebsitebuildereerobooktnasheimdnseero-stagetechcrscsslorigingohomecdbedeeeiemesecabgngilnlalplchfisiincnnoroptatitmtltruauhulumkdkukskjplvtrgrfrkrhrusesismycynzcznetinteduassoososcloudstgbetaaezaeuhkusjswzhatenadiarycdn77hoptozaptois-a-knightmyftpno-ipjpnddnssdpdnsspdnsbarsysweetpepperis-a-bruinsfanis-very-sweetservegameis-a-soxfanhomelinuxcdn77-secureservebbsmisconfusedwebredirectblogsitefreedesktopcouchpotatofriestoolforgeaccesscamis-lostreadmyblogsmall-webfedorapeopleserveftpis-a-celticsfaniptimemywirepotagertwmailin-dslsellsyourhomeread-booksfreeddnscable-modemis-savednflfanufcfanmlbfanstuff-4-saleendoftheinternetin-vpnmy-firewallhomeftpis-localis-a-chefboldlygoingnowherewebhopselfipkicks-assroxatunkcamdvrfedoraprojectgotdnsdvrdnsdyndnspubtlspimientahomeunixdontexistfedorainfracloudwmflabsfspagesbmoattachmentsteckidsfamilydsdnsaliasdynaliasnow-dnscloudnsdoomdnsduckdnsblogdnshomednsroutingthecloudendofinternetdsmynasip-dynamicpoivronhttpbinmyfirewallis-very-evilmysecuritycamerais-a-linux-userwmcloudis-a-geektuxfamilyis-a-candidatedoesntexistis-very-badhobby-sitegame-hostaltervistais-foundis-a-patsfandnsdojohepforgepodzonedynservcollegefanis-very-goodfrom-meis-very-niceisa-geeknerdpolacmedsldingorgcomnomgobabonetedutungintasuddnmydoobontonanoupleskaemhlxmyboxrockyprvcydeuxfleurssolidresdraftbitflypodlivemeunrentvibekitdeedprodomgscanspdnscodebergheyflowstatichostlinkyhostmymagicmeetsurgeblacktopsorgmilcomnomgobneteduorgcomeduiorgmilcomngonetedugovcloudns1337ngrokacorggogfamcomwebgobnetedugokgopgkpgovgosbiz1solpasaugumicsopozpapuwmwsrprusiskwpspkppspkmpspokeoiawsawifoumsdnskokwpmuppuppsppiwwiwoowuzswkzoschrzpisdnwzmiuwwitdpssewsseumigugimoirmpinbwinbwiihupporzgwgriwupowwskrwioswuozstarostwokonsulattmpccopruszkowmyspreadshopostrodakartuzyopolegminamediaustkazgorajgoraolawailawalomzawloclradombytomjaworznotargilubinkoninzagantorunkutnokepnonakloczestsopotsanokturekplockslasksklepzarowlukowmedaidgdaorgmilrelcomnomatmgsmartneteduelkgovwawsossexbiztgorysejnytychypomorzeboleslawiechomesklepsdscloudunicloudzakopanelegnicarawa-mazbydgoszczswidnikkrasnikwloclawekbielawamragowograjeworealestatebeskidykaszubymalopolskaprzeworskswiebodzinlecznadfirmaszkolawarmiagdyniamiastakazimierz-dolnymalborkswidnicadlugolekaostrolekapodlasieelblagtravelsimplesitezachpomormielecszczecinnieruchomosciwalbrzychlezajsklublinbedzinpoznanwielunmielnooleckostarachowicedkontopowiatwroclawrybniksuwalkileborkslupskgdanskostrowwlkptarnobrzegtourismwegrowkrakowglogowyou2pilanysamailwrocinfoagroautobeepshoppriviqhslapypiszlodzcfolksecommerce-shopmazurypulawyskoczowrzeszowpomorskiezgierzkaliszolkuszlowiczostrowiecsosnowiecmazowszewodzislawbialowiezazgorzeleckatowicepabianicejelenia-gorawolominkarpaczsieradznowarudaczeladzkonskowolaskierniewiceswinoujscieturystykabieszczadycieszynketrzynolsztynbialystokbabia-goraprochowicewarszawastalowa-wolapolkowicegorlicegliwiceponiatowalimanowalubartowaugustowkobierzyceopocznognieznoszczytnokolobrzegshoparenapodhalebielskoklodzkostargardcoshipatwithplayitownnamecoorgnetedugovacorgcomproestnetedugovbiznameislaprofinfoprodrechtngrokmedaaaacacpaenglawjurbarenterbarsykeeneticavocatacctcloudnsorgcomsecplonetedugov123paginaweborgcomnetintedugovnomepublidkinbarsygovx443cloudnsorgmilcomnetedugovcooporgmilcomschnetedugovnamecomcanvarnetlibassoaemclantmcontstoreorgcomnomrecwwwbarsyfirminfoshopartsv6stackitmyddnswebspacelima-cityacincooxorgedugovbarsybrendlyhbvpsvpsspectrumlandinghostingacppmordoviamcprecbgorgmilcomspbnetintedumsknovgovbirrasmcdirmytisvladimirnalchikadygeyamarinepyatigorskmyjinobashkiriaeurodirvladikavkazna4ugroznykustanaikalmykiacldmaildagestanhostingirancloudappssmferritebuildcloudcanvaliaravalrwxwixdevelopmentagentlabappwritemigrationneedleverceldatabasestackitcodereplxverfrmrravendbsanityonporterlovablemistralaccoorgmilnetgovcoopmedorgcompubschnetedugovservicemecomygovorggovtvmedorgcomnetedugovinfoedgfacbmlonihkutwpsryxzbdtmacfhppmyspreadshopbrandpartiorgcomfhvpress123minsidaitcouldbeworlanbibkommunalforbundfhskiopsyskomvuxkomforbnaturbruksgymnloginlineorgcomnetedugovenscaledeuusentsurgebotdaxportorgmilcomnetgovnowteleporthashbangsboxbearlyplatformlovablebarsyshopwarebasehoplixbarsyonlinemsf5is-agitpagewawamscofigma-govgreybullcaffeinefigmacanvaceeroelfsoltstscwputernippybarsywirechunkapplipplisupportchatgptsquareomniweopensocialcpanelplaycodefusebasenotionnovecorewpsquaredpreviewjelecyonbyensrhtklivfastvpspieboxconvexmedusajsjouwwebheyflowskyscribeplatformshdocsflowyloginlineartifenmadethissourcecraftclouderarunableagentalorgorgcomartedugouvunivmeorgcomnetedugovzitesurveysstatichfheiyumanusdeepdynamicxs4allprojectmyfastubervibehostapp-ionosdeployagentmecoorgcomschnetedugovbizcncostoreorgmilcomneteduembaixadaconsuladokiraranohoprincipesaotomeheliohobarsystorebaseshopwaresellfyaisanityabkhaziavologdamordoviapenzalenugsochinavoiexnetspbmsknovnorth-kazakhstanashgabadkareliaarmeniageorgiavladimirnalchikivanovobukharaadygeyakhakassiakalugakrasnodarjambylaktyubinsktroitskbryanskobninskkurganazerbaijanpokrovskbashkiriatselinogradvladikavkazmurmansktulatuvamangyshlaktashkentchimkentgroznykaragandatermezarkhangelskkustanaikalmykiabalashoveast-kazakhstankaracoldagestantogliattibarsyredorgcomgobedumirenaccoorgjelasticdiscourseapplayerbasecleverappsrunableschacmiincogoornetonlineshopcogoorgmilcomwebnicnetintedugovbiznametestcoorgmilcomnomnetedugovorangecloudpersoindorgcomfinnatnetgovensmincomtourismintlinfox0611orgmilcomnetedugovquickconnectvpnplusprequalifymeaddrmyaddrwadlnctvavdrk12orgmilpolbeltelcomwebgennetedutskkepgovbbsbiznameinfocoorgmilcompronetedugovbiznameinfobetter-thanworse-thansakurafromdyndnson-the-webmymailerorgmilurlcomneteduidvgovmydnsgameclubebizmeneacsccogotvorhotelmilmobiinfovodteiflgplkmsmsbcckhincndnvncoztltmkckppzpdprvcvkvlvcrkrkscxuzchernovtsyrivneyaltaodesavolynrovnolutskltdinforgcomnetedugovbizvinnicazhitomirternopilpoltavakropyvnytskyizaporizhzhiasevastopolsebastopoluzhgoroduzhhorodkharkovkharkivvinnytsiakhmelnytskyizaporizhzhecrimeaodessazhytomyrnikolaevcherkassydonetskluganskluhanskkirovogradivano-frankivskchernivtsikrymkievkyivlvivsumyzakarpattiamykolaivcherkasychernigovkhersonchernihivdnipropetrovskdnepropetrovskkhmelnitskiyneacsccogoorusorgmilcomedugovmyspreadshopno-ipbarsybarsyonlinelayershiftnh-servretrosnubapicampaignservicelugaffinitylotteryweeklylotteryraffleentrygluglugsmeaccoindependent-inquestnimsitecopropymntkk5ltdorgplcschnetgovnhsbarsyindependent-commissionindependent-reviewpolicepublic-inquiryindependent-panelconnhospwwxxindependent-inquiryroyal-commissionoraclegovcloudappscck12libaws-govccphxcclibpvtparochchtrcck12libcceatonk12coglibtecgendstmusann-arborwashtenawcck12glghcck12sealibforksolympiabainbridge-islkeyporthoquiamyarrow-pointcentraliaport-townsendsequimport-ludlowrentonsilverdalebremertonredmondsheltonbellevueport-orchardport-angeleskingstonchehalisaberdeengig-harborseattlepoulsboidmdndsddemenegacalamaiavawapailalflnmdcncscohnhmihiviwiriinmntnmocoutvtctmtgunjokakwvnvprarorasmskstxwynykyazisadninsnngosrvis-byservernamepointtoenscaledland-4-salefreeddnsstuff-4-saleazure-apic-omnoipdatabricksappscloudnsgolffanheliohostazurewebsitesgvorgmilcomgubneteducoorgcomnetd0egvorgmilcomnetedugovmydnsiacostoree12orgmilcomnomwebgobbibrectecnetintedugovraremprendefirminfoartseducok12orgcomnethidnsadidacaionioapsonlahanamhanoicamauhueorgcompronetintedugovbizbacninhtayninhhoabinhnamdinhtravinhhaiphongvinhlonghaiduongquangnamquangtrithuathienhuequangninhbacgianghaugiangquangbinhsoctrangbentrethanhphohochiminhdanangkontumhatinhkhanhhoathanhhoahealthgialailaocaiyenbaibackanngheanlonganphuyenphuthocanthodaklakdongnainameinfovinhphucdongthapkiengiangtiengiangquangngailaichaulangsonlamdongdaknonghagiangangiangcaobangbinhduongninhthuanbinhthuanbaclieuthaibinhninhbinhbinhdinhtuyenquanghungyenbaria-vungtauthainguyendienbienbinhphuocschbizputerpubatomsorgcomnetedugovcloud66advisormypetsdyndnsxn--8dbq2axn--4dbgdty6cxn--5dbhl8dxn--hebda8bxn--80auxn--d1atxn--c1avgxn--o1acxn--o1achxn--90azhxn--55qx5dxn--uc0atvxn--od0algxn--wcvs22dxn--gmqw5axn--mxtq1mxn--12c1fe0brxn--h3cuzk1dixn--12co0c3b4evaxn--12cfi8ixb8lxn--o3cyx2axn--m3ch0j3axn--j1adpxn--90amcxn--90a1afxn--h1ahnxn--j1ael8bxn--h1alizxn--c1avgxn--j1aefxn--80aaa0cvacxn--41acaffeineexeopentunnelbotdashtelebitorginttmaccoagricorgmilnomwebnicngonetaltedugovlawnisschoolgrondaraccoorgmilcomschnetedugovbizinfoprg1-zeropseurekatritonstackitlimazeropsaccoorgmilgovяспборгкоммскбизмирсамаракрымсочиакодпроргобрупрצהלממשלישובאקדמיהองค์กรธุรกิจรัฐบาลศึกษาทหารเน็ต教育網絡組織公司政府個人닷넷한국澳门新闻澳門联通家電嘉里招聘通販닷컴삼성コムგეбгрфеюadcdbdgdidmdsdtdaebedeeegeiejekemenepereseveyegabacalamanauavapaqasazacfbfafgfnfpfwftfbgcgagggegkgngmgsgpgvgtgugilmlnlalclglplsltlhmimjmkmmmomambmcmdmfmgmzmpmsmtmgbbblbsbecccacnclcmcvctcscmhkhghchbhthphshlinikifigiaibicivisikninhnmncnbngnsnpnvntnjoionomobocoaofodorosotoptstttytatbtetgtithtmtltrusuvuaucueuguhulumunufjdjbjtjsjlkmkhkfkdkcktkukskpkgpmpnpkpjpgqaqmqiqsvtvcvbvmvlvrwpwtwzwbwcwawgwkwmwtrsrprgrfrercrbrarnrmrlrkrirhrwsusrssspsgsesbsaslsmsissxmxaxcxuypysylymykygybycyuztzsznzmzkzdzczbzazελευ世界台灣购物公益点看臺灣网络書籍在线网站手机机构大拿游戏信息台湾谷歌慈善商标香港中国餐厅网址中國商城食品微博政务移动集团公司八卦商店健康网店政府时尚佛山中信娱乐广东企业homedepotengineeringاماراتrepublicankuokgroupversicherungchannelcitadelxn--pgbs0dhxn--b4w605ferdstatebankwebsitexn--mgb9awbf亚马逊淡马锡alibabaxn--ngbc5azdxn--mgbbh1axn--45br5cyltoshibabuildworldcloudtradeguideplacespacedancemoviephoneprimesmilebiblestyleappleazurestoreskypegripexn--l1accdrivelottehorsehouseleasechasereisestadahondaomegaaetnaamicaninjanokiamediadeltavodkaedekaosakapizzaslingemailgmailtirolshelltmallfinallegaltotalhotelamfamforumrehabmusicciticricohcoachwatchboschearthfaithirishmiamiarchidubaiguccipraxiみんなストアセールcanonsalononionnikonepsonkoelngreensevencrownikanoradioaudioweiboglobopromogalloyahoociscorodeovideomangobingotokyovolvolottokyotophotosmartsportquesttrusthyattjetztadultcymrubaidutushuxn--kprw13dubankclickblackmerckgroupsharpcheapnowtvxn--h2brj9cקוםհայоргсрбмонкомбелмкдқазрусукрمصرقطرعربكومdadcfdmedwedredphdthdbidpidkrdmsdltdiceonewmeglemoerwecfageacbanbambaaaammakianraspacpaaxawtfbcgaegongingaigvigorgdogdhlmilrilonlaolloluoljllcalgalnflafltelsrlfrllplkimibmcamcombommomifmabbjcbscbwebcabnabtabmlbpubabcbbcnecincpncllcstcwtcpwcnyckfhbzhovhmoiskiobisbitcifyituipinvinwinxincbnbcnmanfangdnmenrenkpnmtnyunrunfununobiojioriohbogmofooboooooacoecoceongoproartistottnttbbtcateatlatvetpetbetnethktmitfitintjothotgotdotbotprueduicujnjyouinknhktdkappsapgapmapdnptopgopllpjmpzipvipripesqtrvdtvitvdevmovgovhivnrwlawsewnewbmwwownowhowdvrftrmtrsfrbarcartvscrseusawsupsubssbsadsddsldssasbmsmlsxxxboxfoxgmxtjxsextaxbuyflydiysoyjoyskypaydaygayxyzanzbizwebersenerpokerlameractortatarsolarລາວคอมไทยtourslocusnexuslexusgiftsbeatsboatspartspressglassswissकॉमनेटtiresgivescodeshomesgamestunesshoescardswalesloansvegastoolsdealsautosparisファッションworkssucksrocksxeroxforexfedexpartylillymoneystudyrugbytoraytoday中文网xn--unup4y天主教飞利浦新加坡enterprises我爱你嘉里大酒店christmasxn--fct429kholdingsxn--8y0a063axn--mgbx4cd0ablifestyleabogadoallstatenetbankكاثوليكxn--s9brj9cxn--gk3at1ebestbuycharityxn--55qx5dmicrosoftpropertybasketballhomegoodscorsicajewelrygallerygrocerysurgerycountrybrusselsverisignferreroxn--czr694bhdfcbankcommbanksoftbankپاكستانپاکستانnextdirectالسعوديهالعليانxn--h2brj9c8cxn--80adxhksshikshaxn--mgbai9azgqp6jcuisinellabarclayscatholicxn--kpry57dcompanyxn--xhq521bblackfridayxn--mgba3a3ejtsandvikxn--d1acj3bacademydownloadمليسياxn--j1amhxn--w4r85el8fhu5dnraipirangaathletaxn--fhbeixn--mgbqly7cvafrzuerichxn--c2br7gஇலங்கைcontractorsxn--io0a7igraphicsinsurancetemasekxn--xkc2al3hye2amotorcyclesphotographydirectoryplumbingxn--vhquvclothingtrainingcleaningwilliamhilllightingxn--mgba3a4f16ashoppingcateringeducationokinawapicturesventuresproductionsxn--9et52uwalmartഭാരതംsupportrealestatecapitalonexn--nqv7fs00emaauspostfloristdentistxn--qxamgodaddybradescobargainsmitsubishikerryhotelsxn--9dbq2axn--3pxu8kimmobilienxn--fjq720axn--mgbtx2bholidaymckinseymadridbusinessbuildersxn--4gbrimмоскваالسعودیةcoffeedegreelacaixapartnersalsaceofficeabbvievoyageorangegeorgeonlinechromemobilekindlegoogleoraclecircleschulesecureinsurexn--mgba7c0bbn0aestatexn--mgbc0a9azcgcruisehangoutxn--vuq861bxn--42c2d9arexrothfirestoneuniversityxn--nnx388alifeinsuranceextraspaceонлайнvermögensberatersoftwarexn--fiqs8sxn--mgbab2bdxn--w4rs40ltiendaभारतम्africatoyotaotsukasakuracameracreditcardnagoyaconsultingnetworktheatermonsterprogressivepioneerxn--55qw42gracingdatingvotingvikinglivinggivingxn--bck1b9a5dre4cbrotherweatherjoburgفلسطينlplfinancialxn--clchc0ea0b2g2a9gcdfutbolschoolsocialglobaldentalwoodsidechanelairtelmatteltravelrealtorwebcamstreamభారత్unicomalstomxn--nodexn--6frz82gmuseumfurniturexn--rvc1e0am3exn--mix891faccenturexn--11b4c3dismailineustardiscountquebeccomsecclinicservicesxn--y9a3aqxn--c1avgswatchchurchsearchالاردنmarketingcontacthealthmonashshoujisanofitaipeiamericanexpresssuzukiアマゾンクラウドポイントbhartiグーグルxn--mgberp4a5d4armemorialxn--1qqw23alondonmormoninstitutevisionbostonnortoncouponmaisonamazonvirginberlindesigndurbanolayannissananquanhitachikaufengardenreisenbayerntechnologydatsunxn--90a3aclatinocasinostudiophysioxn--ngbe9e0apharmacytattootaobaoaramcoexpertreportabbottdirectselectimamatfairwindspictettargetmarketintuittravelersinsurancecreditdupontryukyusuppliesxn--tckwebnpparibasschmidtmerckmsdyodobashirestaurantbridgestonecricketxn--fpcrj9c3dbostikbroadwayattorneylefrakemerckxn--fiq228c5hscareersfarmerswinnersflowersxn--wgbh1cguitarsxn--54b7fta0ccxn--p1acfmakeupgalluplandroverxn--kcrx77d1x4agoldpointbauhausxn--mgbayh7gpahiphopplaystationxn--mgba3a4fraxn--eckvdtc9dhyundaixn--gckr3f0fistanbulticketsmarketsflightschintaireviewsxn--3e0b707ewindowsxn--fiqz9sfinancialxn--fzys8d69uvgmابوظبيdiscoverreviewবাংলাxn--5su34j936bgsgmoscowobserverapartmentsдетиارامكوсайтeurovisionxn--i1b6b1a6a2exn--xkc2dl3a5ee0hتونسموقعبارتڀارتشبكةعمانبيتكعراقreadkredbondlandbandfundfoodprodgoldfordtubecafesafelifeggeeieeefreefagepagegugezonewinememenamegamesaleablebikenikelikecarecbreherefiresaveloveliveblueartedatesitevotecaseluxebofamodaltdaasdatiaayogasinavanashiaasiajavabbvatevavivadatazaraarpacasavisasncfprofmaifsurfgolfdvagsongbingpingwangkpmggoogblogpohlfailcooldellcalldeallidlsarlfilmteamroomfarmimdbarabclubhdfcicbchsbcgmbhrichtechfishdishcashminiernikddiaudiwikimobitaxicitikiwidesiqponskinloanakdnwienopenporncerntownimmolimoolloinfonicofidolegosaxozeroaerovivoautovotomotofastbestresthostpostnextlgbtchatseatgiftmeetdietreitmintrentgentspotscotguruitausohumenucyoubanklinkpinkdclktalksilkbookseekworkrsvpaarpjeepshopcoophelpcamppccwshowbeerstarruhrflirweirhaircarsparsjprshausplusnewstipstoysjobskidsfanspicsdocsxboxamexsexynavycitysonyarmyallybabyplaydeliverybuzzgbizlamborghiniphilipsලංකාಭಾರತfitnessexpresslanxesspfizercenterwalterlawyersoccercareerkosherbrokerlockerdealerdoctorauthorxn--mgbqly7c0a67fbcvermögensberatungjaguarxn--pssy2uxn--hxt814eflickrrepairrogersairbusxn--mgbai9a5eva00beventsyachtsxn--t60b56aভাৰতভারতभारतभारोतviajeshermeshughesxn--j1aefसंगठनvillasଭାରତclaimshotelsભારતzapposphotosjuegoscondostatamotorsgratistennisਭਾਰਤtkmaxxtjmaxxschaeffleryandexxn--80aswgrealtysafetybeautyluxuryxn--3ds443gsupplyfamilyxn--o3cw4hhockeysydneyxn--90aenissayalipayenergycomputeragencyxn--rovu88b電訊盈科xn--gecrj9cstatefarmaccountantaquarelleolayangroup香格里拉xn--p1ai组织机构xn--1ck2e1bxn--mgbt3dhdschwarzموريتانياabudhabinowruzkomatsufujitsuhospitalxn--80asehdbxn--mgbtf8flxn--j6w193gxn--yfro4i67oprudentialxn--flw351ecruisescoursesrecipesxn--e1a4cferrarixn--ses554gxn--wgbl6awatchesstaplessinglesxn--mgbcpq6gpa1axn--otu796dpropertiescreditunionxn--mgbah1a3hjkrdstockholmhisamitsuالسعوديةstcgroupdomainsoriginscouponsbloombergclubmedfroganslimitedxn--80aqecdr1aexposedinternationalequipmentbarclaycardxn--q7ce6axn--mgbi4ecexpprotectionassociatesconstructionxn--cck2b3bxn--45q11candroidfoundationישראלxn--mgbca7dzdocliniqueboutiqueengineerxn--qxa6asystemsfirmdalefashionauctionxn--nqv7finfinitirentalsreliancetradingweddingfishinghostinggentingbookingcookingxn--3hcrj9cgraingerxn--czrs0tdemocratsamsungyokohamaxn--h2breg3evexn--nyqy26alundbeckmelbournevacationssolutionsfrontierxn--vermgensberatung-pwbmanagementxn--cg4bkixn--mgb2ddeslincolnhamburgsandvikcoromantblockbusterairforcebarefootxn--4dbrk0ceinvestmentsfeedbackcommunityxn--ngbrxالبحرينdiamondsamsterdamhealthcareredumbrellaxn--mxtq1mxn--2scrj9cagakhanxn--mgbpl2fhкатоликcaravanசிங்கப்பூர்richardlimortgageamericanfamilyxn--fzc2c9e2cscholarshipssaarlandxn--imr513nvlaanderensamsclubgoodyearkitchenஇந்தியாweatherchannelallfinanzxn--kput3iالسعودیۃxn--90aisxn--efvy88hالجزائرxn--mgbaam7a8hexchangejpmorganxn--tiq49xqyjfidelitysecurityxn--mk1bu44cwanggouxn--fiq64bxn--6qq986b3xlxn--mgbbh1a71exn--80ao21amarshallsxn--5tzm5gtravelerspanasoniclatrobeyoutubeaccountantsxn--rhqv96gxn--cckwcxetdanalyticsxn--ygbi2ammxبازاربھارتسوريةorganicfreseniusسورياxn--9krt00axn--qcka1pmcxn--jlq480n2rgdeloittesciencefinancexn--jvr189mxn--30rr7yhomesensehotmailbaseballfootballleclercboehringerxn--q9jyb4cxn--mix082fاليمنهمراهpolitieسودانايرانایرانnetflixyamaxunxn--lgbbat1ad8jcollegestoragecapetowncolognekerrypropertiesxn--mgbgu82axn--ogbpf8flxn--czru2dwhoswhociprianilasallexn--g2xx48cforsalebanamexaudiblexn--vermgensberater-ctbxn--zfr164bericssonvanguardxn--45brj9cindustriestheatremarriottxn--3bst00mcomparexn--mgberp4a5d4a87gcapitaldigitalالمغربbarcelonashangrilaxn--d1alfcalvinkleinwwwcitysapporokawasakinagoyasendaikobekitakyushuyokohamackjp", rulesRoot = 687, exceptionsRoot = 691;

  // node_modules/tldts/dist/es6/src/suffix-trie.js
  var charCodeAt3 = String.prototype.charCodeAt, numberOfNodes = nodeFlags.length, numberOfEdges = edgeLength.length, edgeOffset = new Uint32Array(numberOfEdges), edgeHash = new Uint32Array(numberOfEdges), wildcardEdge = new Int32Array(numberOfNodes).fill(-1);
  for (let node = 0, offset = 0; node < numberOfNodes; node += 1)
    for (let edge = edgeStart[node]; edge < edgeStart[node + 1]; edge += 1) {
      edgeOffset[edge] = offset;
      let end = offset + edgeLength[edge], hash = 5381;
      for (let i = end - 1; i >= offset; i -= 1)
        hash = hash * 33 ^ labelText.charCodeAt(i);
      edgeHash[edge] = hash >>> 0, edgeLength[edge] === 1 && labelText.charCodeAt(offset) === 42 && (wildcardEdge[node] = edge), offset = end;
    }
  var matchNode = -1, matchStart = 0, matchEnd = 0;
  function labelEquals(edge, hostname, start, length) {
    if (edgeLength[edge] !== length)
      return !1;
    let offset = edgeOffset[edge];
    for (let i = 0; i < length; i += 1)
      if (labelText.charCodeAt(offset + i) !== hostname.charCodeAt(start + i))
        return !1;
    return !0;
  }
  function findEdge(node, hash, hostname, start, length) {
    let lo = edgeStart[node], hi = edgeStart[node + 1];
    for (; lo < hi; ) {
      let mid = lo + hi >>> 1, value = edgeHash[mid];
      if (value < hash)
        lo = mid + 1;
      else if (value > hash)
        hi = mid;
      else {
        for (let e = mid; e >= lo && edgeHash[e] === hash; e -= 1)
          if (labelEquals(e, hostname, start, length))
            return e;
        for (let e = mid + 1; e < hi && edgeHash[e] === hash; e += 1)
          if (labelEquals(e, hostname, start, length))
            return e;
        return -1;
      }
    }
    return -1;
  }
  function walk(hostname, root, allowedMask) {
    let node = root, end = hostname.length, hash = 5381;
    matchNode = -1;
    for (let i = hostname.length - 1; i >= 0; i -= 1) {
      let code = charCodeAt3.call(hostname, i);
      if (code === 46) {
        let start = i + 1, edge2 = findEdge(node, hash >>> 0, hostname, start, end - start);
        if (edge2 === -1 && end !== start && (edge2 = wildcardEdge[node]), edge2 === -1)
          return matchNode !== -1;
        node = edgeChild[edge2], (nodeFlags[node] & allowedMask) !== 0 && (matchNode = node, matchStart = start, matchEnd = end), end = i, hash = 5381;
      } else
        hash = hash * 33 ^ code;
    }
    let edge = findEdge(node, hash >>> 0, hostname, 0, end);
    return edge === -1 && end !== 0 && (edge = wildcardEdge[node]), edge !== -1 && (node = edgeChild[edge], (nodeFlags[node] & allowedMask) !== 0 && (matchNode = node, matchStart = 0, matchEnd = end)), matchNode !== -1;
  }
  function suffixLookup(hostname, options, out) {
    if (fast_path_default(hostname, options, out))
      return !1;
    let allowedMask = (options.allowPrivateDomains ? 2 : 0) | (options.allowIcannDomains ? 1 : 0);
    if (walk(hostname, exceptionsRoot, allowedMask))
      return out.isIcann = (nodeFlags[matchNode] & 1) !== 0, out.isPrivate = (nodeFlags[matchNode] & 2) !== 0, out.publicSuffix = hostname.slice(matchEnd + 1), !0;
    if (walk(hostname, rulesRoot, allowedMask))
      return out.isIcann = (nodeFlags[matchNode] & 1) !== 0, out.isPrivate = (nodeFlags[matchNode] & 2) !== 0, out.publicSuffix = hostname.slice(matchStart), !1;
    out.isIcann = !1, out.isPrivate = !1;
    let lastDot = hostname.lastIndexOf(".");
    return out.publicSuffix = lastDot === -1 ? hostname : hostname.slice(lastDot + 1), !1;
  }

  // node_modules/tldts/dist/es6/index.js
  var RESULT = getEmptyResult();
  function getDomain2(url, options) {
    return resetResult(RESULT), parseImpl(url, 3, suffixLookup, options, RESULT).domain;
  }

  // node_modules/tough-cookie/dist/index.js
  function pathMatch(reqPath, cookiePath) {
    return !!(cookiePath === reqPath || reqPath.indexOf(cookiePath) === 0 && (cookiePath[cookiePath.length - 1] === "/" || reqPath.startsWith(cookiePath) && reqPath[cookiePath.length] === "/"));
  }
  var SPECIAL_USE_DOMAINS2 = ["local", "example", "invalid", "localhost", "test"], SPECIAL_TREATMENT_DOMAINS = ["localhost", "invalid"], defaultGetPublicSuffixOptions = {
    allowSpecialUseDomain: !1,
    ignoreError: !1
  };
  function getPublicSuffix(domain, options = {}) {
    options = { ...defaultGetPublicSuffixOptions, ...options };
    let domainParts = domain.split("."), topLevelDomain = domainParts[domainParts.length - 1], allowSpecialUseDomain = !!options.allowSpecialUseDomain, ignoreError = !!options.ignoreError;
    if (allowSpecialUseDomain && topLevelDomain !== void 0 && SPECIAL_USE_DOMAINS2.includes(topLevelDomain)) {
      if (domainParts.length > 1)
        return `${domainParts[domainParts.length - 2]}.${topLevelDomain}`;
      if (SPECIAL_TREATMENT_DOMAINS.includes(topLevelDomain))
        return topLevelDomain;
    }
    if (!ignoreError && topLevelDomain !== void 0 && SPECIAL_USE_DOMAINS2.includes(topLevelDomain))
      throw new Error(
        `Cookie has domain set to the public suffix "${topLevelDomain}" which is a special use domain. To allow this, configure your CookieJar with {allowSpecialUseDomain: true, rejectPublicSuffixes: false}.`
      );
    let publicSuffix = getDomain2(domain, {
      allowIcannDomains: !0,
      allowPrivateDomains: !0
    });
    if (publicSuffix) return publicSuffix;
  }
  function permuteDomain(domain, allowSpecialUseDomain) {
    let pubSuf = getPublicSuffix(domain, {
      allowSpecialUseDomain,
      ignoreError: !0
    });
    if (!pubSuf)
      return;
    if (pubSuf == domain)
      return [domain];
    domain.slice(-1) == "." && (domain = domain.slice(0, -1));
    let parts = domain.slice(0, -(pubSuf.length + 1)).split(".").reverse(), cur = pubSuf, permutations = [cur];
    for (; parts.length; )
      cur = `${parts.shift()}.${cur}`, permutations.push(cur);
    return permutations;
  }
  var Store = class {
    constructor() {
      this.synchronous = !1;
    }
    /**
     * @internal No doc because this is an overload that supports the implementation
     */
    findCookie(_domain, _path, _key, _callback) {
      throw new Error("findCookie is not implemented");
    }
    /**
     * @internal No doc because this is an overload that supports the implementation
     */
    findCookies(_domain, _path, _allowSpecialUseDomain = !1, _callback) {
      throw new Error("findCookies is not implemented");
    }
    /**
     * @internal No doc because this is an overload that supports the implementation
     */
    putCookie(_cookie, _callback) {
      throw new Error("putCookie is not implemented");
    }
    /**
     * @internal No doc because this is an overload that supports the implementation
     */
    updateCookie(_oldCookie, _newCookie, _callback) {
      throw new Error("updateCookie is not implemented");
    }
    /**
     * @internal No doc because this is an overload that supports the implementation
     */
    removeCookie(_domain, _path, _key, _callback) {
      throw new Error("removeCookie is not implemented");
    }
    /**
     * @internal No doc because this is an overload that supports the implementation
     */
    removeCookies(_domain, _path, _callback) {
      throw new Error("removeCookies is not implemented");
    }
    /**
     * @internal No doc because this is an overload that supports the implementation
     */
    removeAllCookies(_callback) {
      throw new Error("removeAllCookies is not implemented");
    }
    /**
     * @internal No doc because this is an overload that supports the implementation
     */
    getAllCookies(_callback) {
      throw new Error(
        "getAllCookies is not implemented (therefore jar cannot be serialized)"
      );
    }
  }, objectToString = (obj) => Object.prototype.toString.call(obj), safeArrayToString = (arr, seenArrays) => typeof arr.join != "function" ? objectToString(arr) : (seenArrays.add(arr), arr.map(
    (val) => val == null || seenArrays.has(val) ? "" : safeToStringImpl(val, seenArrays)
  ).join()), safeToStringImpl = (val, seenArrays = /* @__PURE__ */ new WeakSet()) => typeof val != "object" || val === null ? String(val) : typeof val.toString == "function" ? Array.isArray(val) ? (
    // Arrays have a weird custom toString that we need to replicate
    safeArrayToString(val, seenArrays)
  ) : (
    // eslint-disable-next-line @typescript-eslint/no-base-to-string
    String(val)
  ) : objectToString(val), safeToString = (val) => safeToStringImpl(val);
  function createPromiseCallback(cb) {
    let callback, resolve, reject, promise = new Promise((_resolve, _reject) => {
      resolve = _resolve, reject = _reject;
    });
    return typeof cb == "function" ? callback = (err, result) => {
      try {
        err ? cb(err) : cb(null, result);
      } catch (e) {
        reject(e instanceof Error ? e : new Error());
      }
    } : callback = (err, result) => {
      try {
        err ? reject(err) : resolve(result);
      } catch (e) {
        reject(e instanceof Error ? e : new Error());
      }
    }, {
      promise,
      callback,
      resolve: (value) => (callback(null, value), promise),
      reject: (error) => (callback(error), promise)
    };
  }
  function inOperator(k, o) {
    return k in o;
  }
  var MemoryCookieStore = class extends Store {
    /**
     * Create a new {@link MemoryCookieStore}.
     */
    constructor() {
      super(), this.synchronous = !0, this.idx = /* @__PURE__ */ Object.create(null);
    }
    /**
     * @internal No doc because this is an overload that supports the implementation
     */
    findCookie(domain, path, key, callback) {
      var _a, _b;
      let promiseCallback = createPromiseCallback(callback);
      if (domain == null || path == null || key == null)
        return promiseCallback.resolve(void 0);
      let result = (_b = (_a = this.idx[domain]) == null ? void 0 : _a[path]) == null ? void 0 : _b[key];
      return promiseCallback.resolve(result);
    }
    /**
     * @internal No doc because this is an overload that supports the implementation
     */
    findCookies(domain, path, allowSpecialUseDomain = !1, callback) {
      typeof allowSpecialUseDomain == "function" && (callback = allowSpecialUseDomain, allowSpecialUseDomain = !0);
      let results2 = [], promiseCallback = createPromiseCallback(callback);
      if (!domain)
        return promiseCallback.resolve([]);
      let pathMatcher;
      path ? pathMatcher = function(domainIndex) {
        for (let cookiePath in domainIndex)
          if (pathMatch(path, cookiePath)) {
            let pathIndex = domainIndex[cookiePath];
            for (let key in pathIndex) {
              let value = pathIndex[key];
              value && results2.push(value);
            }
          }
      } : pathMatcher = function(domainIndex) {
        for (let curPath in domainIndex) {
          let pathIndex = domainIndex[curPath];
          for (let key in pathIndex) {
            let value = pathIndex[key];
            value && results2.push(value);
          }
        }
      };
      let domains = permuteDomain(domain, allowSpecialUseDomain) || [domain], idx = this.idx;
      return domains.forEach((curDomain) => {
        let domainIndex = idx[curDomain];
        domainIndex && pathMatcher(domainIndex);
      }), promiseCallback.resolve(results2);
    }
    /**
     * @internal No doc because this is an overload that supports the implementation
     */
    putCookie(cookie, callback) {
      var _a, _b;
      let promiseCallback = createPromiseCallback(callback), { domain, path, key } = cookie;
      if (domain == null || path == null || key == null)
        return promiseCallback.resolve(void 0);
      let domainEntry = (_a = this.idx[domain]) != null ? _a : /* @__PURE__ */ Object.create(null);
      this.idx[domain] = domainEntry;
      let pathEntry = (_b = domainEntry[path]) != null ? _b : /* @__PURE__ */ Object.create(null);
      return domainEntry[path] = pathEntry, pathEntry[key] = cookie, promiseCallback.resolve(void 0);
    }
    /**
     * @internal No doc because this is an overload that supports the implementation
     */
    updateCookie(_oldCookie, newCookie, callback) {
      if (callback) this.putCookie(newCookie, callback);
      else return this.putCookie(newCookie);
    }
    /**
     * @internal No doc because this is an overload that supports the implementation
     */
    removeCookie(domain, path, key, callback) {
      var _a, _b;
      let promiseCallback = createPromiseCallback(callback);
      return (_b = (_a = this.idx[domain]) == null ? void 0 : _a[path]) == null || delete _b[key], promiseCallback.resolve(void 0);
    }
    /**
     * @internal No doc because this is an overload that supports the implementation
     */
    removeCookies(domain, path, callback) {
      let promiseCallback = createPromiseCallback(callback), domainEntry = this.idx[domain];
      return domainEntry && (path ? delete domainEntry[path] : delete this.idx[domain]), promiseCallback.resolve(void 0);
    }
    /**
     * @internal No doc because this is an overload that supports the implementation
     */
    removeAllCookies(callback) {
      let promiseCallback = createPromiseCallback(callback);
      return this.idx = /* @__PURE__ */ Object.create(null), promiseCallback.resolve(void 0);
    }
    /**
     * @internal No doc because this is an overload that supports the implementation
     */
    getAllCookies(callback) {
      let promiseCallback = createPromiseCallback(callback), cookies = [], idx = this.idx;
      return Object.keys(idx).forEach((domain) => {
        var _a;
        let domainEntry = (_a = idx[domain]) != null ? _a : {};
        Object.keys(domainEntry).forEach((path) => {
          var _a2;
          let pathEntry = (_a2 = domainEntry[path]) != null ? _a2 : {};
          Object.keys(pathEntry).forEach((key) => {
            let keyEntry = pathEntry[key];
            keyEntry != null && cookies.push(keyEntry);
          });
        });
      }), cookies.sort((a, b) => (a.creationIndex || 0) - (b.creationIndex || 0)), promiseCallback.resolve(cookies);
    }
  };
  function isNonEmptyString(data) {
    return isString(data) && data !== "";
  }
  function isEmptyString(data) {
    return data === "" || data instanceof String && data.toString() === "";
  }
  function isString(data) {
    return typeof data == "string" || data instanceof String;
  }
  function isObject(data) {
    return objectToString(data) === "[object Object]";
  }
  function validate(bool, cbOrMessage, message) {
    if (bool) return;
    let cb = typeof cbOrMessage == "function" ? cbOrMessage : void 0, options = typeof cbOrMessage == "function" ? message : cbOrMessage;
    isObject(options) || (options = "[object Object]");
    let err = new ParameterError(safeToString(options));
    if (cb) cb(err);
    else throw err;
  }
  var ParameterError = class extends Error {
  }, version = "6.1.1", PrefixSecurityEnum = {
    SILENT: "silent",
    STRICT: "strict",
    DISABLED: "unsafe-disabled"
  };
  Object.freeze(PrefixSecurityEnum);
  var IP_V6_REGEX = `
\\[?(?:
(?:[a-fA-F\\d]{1,4}:){7}(?:[a-fA-F\\d]{1,4}|:)|
(?:[a-fA-F\\d]{1,4}:){6}(?:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)(?:\\.(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)){3}|:[a-fA-F\\d]{1,4}|:)|
(?:[a-fA-F\\d]{1,4}:){5}(?::(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)(?:\\.(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)){3}|(?::[a-fA-F\\d]{1,4}){1,2}|:)|
(?:[a-fA-F\\d]{1,4}:){4}(?:(?::[a-fA-F\\d]{1,4}){0,1}:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)(?:\\.(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)){3}|(?::[a-fA-F\\d]{1,4}){1,3}|:)|
(?:[a-fA-F\\d]{1,4}:){3}(?:(?::[a-fA-F\\d]{1,4}){0,2}:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)(?:\\.(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)){3}|(?::[a-fA-F\\d]{1,4}){1,4}|:)|
(?:[a-fA-F\\d]{1,4}:){2}(?:(?::[a-fA-F\\d]{1,4}){0,3}:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)(?:\\.(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)){3}|(?::[a-fA-F\\d]{1,4}){1,5}|:)|
(?:[a-fA-F\\d]{1,4}:){1}(?:(?::[a-fA-F\\d]{1,4}){0,4}:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)(?:\\.(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)){3}|(?::[a-fA-F\\d]{1,4}){1,6}|:)|
(?::(?:(?::[a-fA-F\\d]{1,4}){0,5}:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)(?:\\.(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)){3}|(?::[a-fA-F\\d]{1,4}){1,7}|:))
)(?:%[0-9a-zA-Z]{1,})?\\]?
`.replace(/\s*\/\/.*$/gm, "").replace(/\n/g, "").trim(), IP_V6_REGEX_OBJECT = new RegExp(`^${IP_V6_REGEX}$`), IP_V4_REGEX = "(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])", IP_V4_REGEX_OBJECT = new RegExp(`^${IP_V4_REGEX}$`);
  function domainToASCII(domain) {
    return new URL(`http://${domain}`).hostname;
  }
  function canonicalDomain(domainName) {
    if (domainName == null)
      return;
    let str = domainName.trim().replace(/^\./, "");
    return IP_V6_REGEX_OBJECT.test(str) ? (str.startsWith("[") || (str = "[" + str), str.endsWith("]") || (str = str + "]"), domainToASCII(str).slice(1, -1)) : /[^\u0001-\u007f]/.test(str) ? domainToASCII(str) : str.toLowerCase();
  }
  function formatDate(date) {
    return date.toUTCString();
  }
  var INVALID_TOKEN_CHARACTER = /[^\x21\x23-\x27\x2A\x2B\x2D\x2E\x30-\x39\x41-\x5A\x5E-\x7A\x7C\x7E]/, CookieName = {
    parse(input) {
      if (!(input.length === 0 || INVALID_TOKEN_CHARACTER.test(input)))
        return input;
    }
  };
  function parseDate(cookieDate) {
    if (!cookieDate)
      return;
    let flags = {
      foundTime: void 0,
      foundDayOfMonth: void 0,
      foundMonth: void 0,
      foundYear: void 0
    }, dateTokens = cookieDate.split(DELIMITER).filter((token) => token.length > 0);
    for (let dateToken of dateTokens) {
      if (flags.foundTime === void 0) {
        let [, hours, minutes, seconds] = TIME.exec(dateToken) || [];
        if (hours != null && minutes != null && seconds != null) {
          let parsedHours = parseInt(hours, 10), parsedMinutes = parseInt(minutes, 10), parsedSeconds = parseInt(seconds, 10);
          if (!isNaN(parsedHours) && !isNaN(parsedMinutes) && !isNaN(parsedSeconds)) {
            flags.foundTime = {
              hours: parsedHours,
              minutes: parsedMinutes,
              seconds: parsedSeconds
            };
            continue;
          }
        }
      }
      if (flags.foundDayOfMonth === void 0 && DAY_OF_MONTH.test(dateToken)) {
        let dayOfMonth = parseInt(dateToken, 10);
        if (!isNaN(dayOfMonth)) {
          flags.foundDayOfMonth = dayOfMonth;
          continue;
        }
      }
      if (flags.foundMonth === void 0 && MONTH.test(dateToken)) {
        let month = months.indexOf(dateToken.substring(0, 3).toLowerCase());
        if (month >= 0 && month <= 11) {
          flags.foundMonth = month;
          continue;
        }
      }
      if (flags.foundYear === void 0 && YEAR.test(dateToken)) {
        let parsedYear = parseInt(dateToken, 10);
        if (!isNaN(parsedYear)) {
          flags.foundYear = parsedYear;
          continue;
        }
      }
    }
    if (flags.foundYear !== void 0 && flags.foundYear >= 70 && flags.foundYear <= 99 && (flags.foundYear += 1900), flags.foundYear !== void 0 && flags.foundYear >= 0 && flags.foundYear <= 69 && (flags.foundYear += 2e3), flags.foundDayOfMonth === void 0 || flags.foundMonth === void 0 || flags.foundYear === void 0 || flags.foundTime === void 0 || flags.foundDayOfMonth < 1 || flags.foundDayOfMonth > 31 || flags.foundYear < 1601 || flags.foundTime.hours > 23 || flags.foundTime.minutes > 59 || flags.foundTime.seconds > 59)
      return;
    let date = new Date(
      Date.UTC(
        flags.foundYear,
        flags.foundMonth,
        flags.foundDayOfMonth,
        flags.foundTime.hours,
        flags.foundTime.minutes,
        flags.foundTime.seconds
      )
    );
    if (!(date.getUTCFullYear() !== flags.foundYear || date.getUTCMonth() !== flags.foundMonth || date.getUTCDate() !== flags.foundDayOfMonth))
      return date;
  }
  var months = [
    "jan",
    "feb",
    "mar",
    "apr",
    "may",
    "jun",
    "jul",
    "aug",
    "sep",
    "oct",
    "nov",
    "dec"
  ], DELIMITER = /[\x09\x20-\x2F\x3B-\x40\x5B-\x60\x7B-\x7E]/, TIME = /^(\d{1,2}):(\d{1,2}):(\d{1,2})(?:[\x00-\x2F\x3A-\xFF][\x00-\xFF]*)?$/, DAY_OF_MONTH = /^[0-9]{1,2}(?:[\x00-\x2F\x3A-\xFF][\x00-\xFF]*)?$/, MONTH = /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[\x00-\xFF]*$/i, YEAR = /^[\x30-\x39]{2,4}(?:[\x00-\x2F\x3A-\xFF][\x00-\xFF]*)?$/, COOKIE_OCTETS = /^[\x21\x23-\x2B\x2D-\x3A\x3C-\x5B\x5D-\x7E]+$/, PATH_VALUE = /[\x20-\x3A\x3C-\x7E]+/, CONTROL_CHARS2 = /[\x00-\x1F]/, TERMINATORS = [`
`, "\r", "\0"];
  function trimTerminator(str) {
    if (isEmptyString(str)) return str;
    for (let t = 0; t < TERMINATORS.length; t++) {
      let terminator = TERMINATORS[t], terminatorIdx = terminator ? str.indexOf(terminator) : -1;
      terminatorIdx !== -1 && (str = str.slice(0, terminatorIdx));
    }
    return str;
  }
  function parseCookiePair(cookiePair, looseMode) {
    cookiePair = trimTerminator(cookiePair);
    let firstEq = cookiePair.indexOf("=");
    if (looseMode)
      firstEq === 0 && (cookiePair = cookiePair.substring(1), firstEq = cookiePair.indexOf("="));
    else if (firstEq <= 0)
      return;
    let cookieName, cookieValue;
    if (firstEq <= 0 ? (cookieName = "", cookieValue = cookiePair.trim()) : (cookieName = cookiePair.slice(0, firstEq).trim(), cookieValue = cookiePair.slice(firstEq + 1).trim()), CONTROL_CHARS2.test(cookieName) || CONTROL_CHARS2.test(cookieValue))
      return;
    let c = new Cookie();
    return c.key = cookieName, c.value = cookieValue, c;
  }
  function parse(str, options) {
    var _a;
    if (isEmptyString(str) || !isString(str))
      return;
    str = str.trim();
    let firstSemi = str.indexOf(";"), cookiePair = firstSemi === -1 ? str : str.slice(0, firstSemi), c = parseCookiePair(cookiePair, (_a = options == null ? void 0 : options.loose) != null ? _a : !1);
    if (!c)
      return;
    if (firstSemi === -1)
      return c;
    let unparsed = str.slice(firstSemi + 1).trim();
    if (unparsed.length === 0)
      return c;
    let cookie_avs = unparsed.split(";");
    for (let cookie_av of cookie_avs) {
      let av = cookie_av.trim();
      if (av.length === 0)
        continue;
      let av_sep = av.indexOf("="), av_key, av_value;
      switch (av_sep === -1 ? (av_key = av, av_value = null) : (av_key = av.slice(0, av_sep), av_value = av.slice(av_sep + 1)), av_key = av_key.trim().toLowerCase(), av_value && (av_value = av_value.trim()), av_key) {
        case "expires":
          if (av_value) {
            let exp = parseDate(av_value);
            exp && (c.expires = exp);
          }
          break;
        case "max-age":
          if (av_value && /^-?[0-9]+$/.test(av_value)) {
            let delta = parseInt(av_value, 10);
            c.setMaxAge(delta);
          }
          break;
        case "domain":
          if (av_value) {
            let domain = av_value.trim().replace(/^\./, "");
            domain && (c.domain = domain.toLowerCase());
          }
          break;
        case "path":
          c.path = av_value && av_value[0] === "/" ? av_value : null;
          break;
        case "secure":
          c.secure = !0;
          break;
        case "httponly":
          c.httpOnly = !0;
          break;
        case "samesite":
          switch (av_value ? av_value.toLowerCase() : "") {
            case "strict":
              c.sameSite = "strict";
              break;
            case "lax":
              c.sameSite = "lax";
              break;
            case "none":
              c.sameSite = "none";
              break;
            default:
              c.sameSite = void 0;
              break;
          }
          break;
        default:
          c.extensions = c.extensions || [], c.extensions.push(av);
          break;
      }
    }
    return c;
  }
  function fromJSON(str) {
    if (!str || isEmptyString(str))
      return;
    let obj;
    if (typeof str == "string")
      try {
        obj = JSON.parse(str);
      } catch (e) {
        return;
      }
    else
      obj = str;
    let c = new Cookie();
    return Cookie.serializableProperties.forEach((prop) => {
      if (obj && typeof obj == "object" && inOperator(prop, obj)) {
        let val = obj[prop];
        if (val === void 0 || inOperator(prop, cookieDefaults) && val === cookieDefaults[prop])
          return;
        switch (prop) {
          case "key":
          case "value":
          case "sameSite":
            typeof val == "string" && (c[prop] = val);
            break;
          case "expires":
          case "creation":
          case "lastAccessed":
            typeof val == "number" || typeof val == "string" || val instanceof Date ? c[prop] = !(val instanceof Date) && val == "Infinity" ? "Infinity" : new Date(val) : val === null && (c[prop] = null);
            break;
          case "maxAge":
            (typeof val == "number" || val === "Infinity" || val === "-Infinity") && (c[prop] = val);
            break;
          case "domain":
          case "path":
            (typeof val == "string" || val === null) && (c[prop] = val);
            break;
          case "secure":
          case "httpOnly":
            typeof val == "boolean" && (c[prop] = val);
            break;
          case "extensions":
            Array.isArray(val) && val.every((item) => typeof item == "string") && (c[prop] = val);
            break;
          case "hostOnly":
          case "pathIsDefault":
            (typeof val == "boolean" || val === null) && (c[prop] = val);
            break;
        }
      }
    }), c;
  }
  var cookieDefaults = {
    // the order in which the RFC has them:
    key: "",
    value: "",
    expires: "Infinity",
    maxAge: null,
    domain: null,
    path: null,
    secure: !1,
    httpOnly: !1,
    extensions: null,
    // set by the CookieJar:
    hostOnly: null,
    pathIsDefault: null,
    creation: null,
    lastAccessed: null,
    sameSite: void 0
  }, _Cookie = class _Cookie2 {
    /**
     * Create a new Cookie instance.
     * @public
     * @param options - The attributes to set on the cookie
     */
    constructor(options = {}) {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o;
      this.key = (_a = options.key) != null ? _a : cookieDefaults.key, this.value = (_b = options.value) != null ? _b : cookieDefaults.value, this.expires = (_c = options.expires) != null ? _c : cookieDefaults.expires, this.maxAge = (_d = options.maxAge) != null ? _d : cookieDefaults.maxAge, this.domain = (_e = options.domain) != null ? _e : cookieDefaults.domain, this.path = (_f = options.path) != null ? _f : cookieDefaults.path, this.secure = (_g = options.secure) != null ? _g : cookieDefaults.secure, this.httpOnly = (_h = options.httpOnly) != null ? _h : cookieDefaults.httpOnly, this.extensions = (_i = options.extensions) != null ? _i : cookieDefaults.extensions, this.creation = (_j = options.creation) != null ? _j : cookieDefaults.creation, this.hostOnly = (_k = options.hostOnly) != null ? _k : cookieDefaults.hostOnly, this.pathIsDefault = (_l = options.pathIsDefault) != null ? _l : cookieDefaults.pathIsDefault, this.lastAccessed = (_m = options.lastAccessed) != null ? _m : cookieDefaults.lastAccessed, this.sameSite = (_n = options.sameSite) != null ? _n : cookieDefaults.sameSite, this.creation = (_o = options.creation) != null ? _o : /* @__PURE__ */ new Date(), Object.defineProperty(this, "creationIndex", {
        configurable: !1,
        enumerable: !1,
        // important for assert.deepEqual checks
        writable: !0,
        value: ++_Cookie2.cookiesCreated
      }), this.creationIndex = _Cookie2.cookiesCreated;
    }
    [/* @__PURE__ */ Symbol.for("nodejs.util.inspect.custom")]() {
      let now = Date.now(), hostOnly = this.hostOnly != null ? this.hostOnly.toString() : "?", createAge = this.creation && this.creation !== "Infinity" ? `${String(now - this.creation.getTime())}ms` : "?", accessAge = this.lastAccessed && this.lastAccessed !== "Infinity" ? `${String(now - this.lastAccessed.getTime())}ms` : "?";
      return `Cookie="${this.toString()}; hostOnly=${hostOnly}; aAge=${accessAge}; cAge=${createAge}"`;
    }
    /**
     * For convenience in using `JSON.stringify(cookie)`. Returns a plain-old Object that can be JSON-serialized.
     *
     * @remarks
     * - Any `Date` properties (such as {@link Cookie.expires}, {@link Cookie.creation}, and {@link Cookie.lastAccessed}) are exported in ISO format (`Date.toISOString()`).
     *
     *  - Custom Cookie properties are discarded. In tough-cookie 1.x, since there was no {@link Cookie.toJSON} method explicitly defined, all enumerable properties were captured.
     *      If you want a property to be serialized, add the property name to {@link Cookie.serializableProperties}.
     */
    toJSON() {
      let obj = {};
      for (let prop of _Cookie2.serializableProperties) {
        let val = this[prop];
        if (val !== cookieDefaults[prop])
          switch (prop) {
            case "key":
            case "value":
            case "sameSite":
              typeof val == "string" && (obj[prop] = val);
              break;
            case "expires":
            case "creation":
            case "lastAccessed":
              typeof val == "number" || typeof val == "string" || val instanceof Date ? obj[prop] = !(val instanceof Date) && val == "Infinity" ? "Infinity" : new Date(val).toISOString() : val === null && (obj[prop] = null);
              break;
            case "maxAge":
              (typeof val == "number" || val === "Infinity" || val === "-Infinity") && (obj[prop] = val);
              break;
            case "domain":
            case "path":
              (typeof val == "string" || val === null) && (obj[prop] = val);
              break;
            case "secure":
            case "httpOnly":
              typeof val == "boolean" && (obj[prop] = val);
              break;
            case "extensions":
              Array.isArray(val) && (obj[prop] = val);
              break;
            case "hostOnly":
            case "pathIsDefault":
              (typeof val == "boolean" || val === null) && (obj[prop] = val);
              break;
          }
      }
      return obj;
    }
    /**
     * Does a deep clone of this cookie, implemented exactly as `Cookie.fromJSON(cookie.toJSON())`.
     * @public
     */
    clone() {
      return fromJSON(this.toJSON());
    }
    /**
     * Validates cookie attributes for semantic correctness. Useful for "lint" checking any `Set-Cookie` headers you generate.
     * For now, it returns a boolean, but eventually could return a reason string.
     *
     * @remarks
     * Works for a few things, but is by no means comprehensive.
     * Checks that the cookie name is a non-empty token as defined in RFC 6265 Section 4.1.1.
     * Nameless cookies (including those parsed in loose mode or created with `new Cookie({ value })`)
     * and names containing characters outside the token grammar (such as `a b`) return `false`.
     * Parsing and storage remain permissive; this check only applies to explicit validation.
     *
     * @beta
     */
    validate() {
      if (CookieName.parse(this.key) === void 0 || !this.value || !COOKIE_OCTETS.test(this.value) || !(this.expires instanceof Date) && this.expires != "Infinity" && !parseDate(this.expires) || this.maxAge != null && this.maxAge !== "Infinity" && (this.maxAge === "-Infinity" || this.maxAge <= 0) || this.path != null && !PATH_VALUE.test(this.path))
        return !1;
      let cdomain = this.cdomain();
      return !(cdomain && (cdomain.match(/\.$/) || getPublicSuffix(cdomain) == null && !IP_V4_REGEX_OBJECT.test(cdomain) && !IP_V6_REGEX_OBJECT.test(cdomain)));
    }
    /**
     * Sets the 'Expires' attribute on a cookie.
     *
     * @remarks
     * When given a `string` value it will be parsed with {@link parseDate}. If the value can't be parsed as a cookie date
     * then the 'Expires' attribute will be set to `"Infinity"`.
     *
     * @param exp - the new value for the 'Expires' attribute of the cookie.
     */
    setExpires(exp) {
      exp instanceof Date ? this.expires = exp : this.expires = parseDate(exp) || "Infinity";
    }
    /**
     * Sets the 'Max-Age' attribute (in seconds) on a cookie.
     *
     * @remarks
     * Coerces `-Infinity` to `"-Infinity"` and `Infinity` to `"Infinity"` so it can be serialized to JSON.
     *
     * @param age - the new value for the 'Max-Age' attribute (in seconds).
     */
    setMaxAge(age) {
      age === 1 / 0 ? this.maxAge = "Infinity" : age === -1 / 0 ? this.maxAge = "-Infinity" : this.maxAge = age;
    }
    /**
     * Encodes to a `Cookie` header value (specifically, the {@link Cookie.key} and {@link Cookie.value} properties joined with "=").
     * @public
     */
    cookieString() {
      let val = this.value || "";
      return this.key ? `${this.key}=${val}` : val;
    }
    /**
     * Encodes to a `Set-Cookie header` value.
     * @public
     */
    toString() {
      let str = this.cookieString();
      return this.expires instanceof Date && (str += `; Expires=${formatDate(this.expires)}`), this.maxAge != null && this.maxAge != 1 / 0 && (str += `; Max-Age=${String(this.maxAge)}`), this.domain && !this.hostOnly && (str += `; Domain=${this.domain}`), this.path && (str += `; Path=${this.path}`), this.secure && (str += "; Secure"), this.httpOnly && (str += "; HttpOnly"), this.sameSite && (this.sameSite.toLowerCase() === _Cookie2.sameSiteCanonical.lax.toLowerCase() ? str += `; SameSite=${_Cookie2.sameSiteCanonical.lax}` : this.sameSite.toLowerCase() === _Cookie2.sameSiteCanonical.strict.toLowerCase() ? str += `; SameSite=${_Cookie2.sameSiteCanonical.strict}` : this.sameSite.toLowerCase() === _Cookie2.sameSiteCanonical.none.toLowerCase() ? str += `; SameSite=${_Cookie2.sameSiteCanonical.none}` : str += `; SameSite=${this.sameSite}`), this.extensions && this.extensions.forEach((ext) => {
        str += `; ${ext}`;
      }), str;
    }
    /**
     * Computes the TTL relative to now (milliseconds).
     *
     * @remarks
     * - `Infinity` is returned for cookies without an explicit expiry
     *
     * - `0` is returned if the cookie is expired.
     *
     * - Otherwise a time-to-live in milliseconds is returned.
     *
     * @param now - passing an explicit value is mostly used for testing purposes since this defaults to the `Date.now()`
     * @public
     */
    TTL(now = Date.now()) {
      var _a;
      if (this.maxAge != null && typeof this.maxAge == "number")
        return this.maxAge <= 0 ? 0 : this.maxAge * 1e3;
      let expires = this.expires;
      return expires === "Infinity" ? 1 / 0 : ((_a = expires == null ? void 0 : expires.getTime()) != null ? _a : now) - (now || Date.now());
    }
    /**
     * Computes the absolute unix-epoch milliseconds that this cookie expires.
     *
     * The "Max-Age" attribute takes precedence over "Expires" (as per the RFC). The {@link Cookie.lastAccessed} attribute
     * (or the `now` parameter if given) is used to offset the {@link Cookie.maxAge} attribute.
     *
     * If Expires ({@link Cookie.expires}) is set, that's returned.
     *
     * @param now - can be used to provide a time offset (instead of {@link Cookie.lastAccessed}) to use when calculating the "Max-Age" value
     */
    expiryTime(now) {
      if (this.maxAge != null) {
        if (this.maxAge === "Infinity")
          return 1 / 0;
        let relativeTo = now || this.lastAccessed || /* @__PURE__ */ new Date(), maxAge = typeof this.maxAge == "number" ? this.maxAge : -1 / 0, age = maxAge <= 0 ? -1 / 0 : maxAge * 1e3;
        return relativeTo === "Infinity" ? 1 / 0 : relativeTo.getTime() + age;
      }
      return this.expires == "Infinity" ? 1 / 0 : this.expires ? this.expires.getTime() : void 0;
    }
    /**
     * Similar to {@link Cookie.expiryTime}, computes the absolute unix-epoch milliseconds that this cookie expires and returns it as a Date.
     *
     * The "Max-Age" attribute takes precedence over "Expires" (as per the RFC). The {@link Cookie.lastAccessed} attribute
     * (or the `now` parameter if given) is used to offset the {@link Cookie.maxAge} attribute.
     *
     * If Expires ({@link Cookie.expires}) is set, that's returned.
     *
     * @param now - can be used to provide a time offset (instead of {@link Cookie.lastAccessed}) to use when calculating the "Max-Age" value
     */
    expiryDate(now) {
      let millisec = this.expiryTime(now);
      return millisec == 1 / 0 ? /* @__PURE__ */ new Date(2147483647e3) : millisec == -1 / 0 ? /* @__PURE__ */ new Date(0) : millisec == null ? void 0 : new Date(millisec);
    }
    /**
     * Indicates if the cookie has been persisted to a store or not.
     * @public
     */
    isPersistent() {
      return this.maxAge != null || this.expires != "Infinity";
    }
    /**
     * Calls {@link canonicalDomain} with the {@link Cookie.domain} property.
     * @public
     */
    canonicalizedDomain() {
      return canonicalDomain(this.domain);
    }
    /**
     * Alias for {@link Cookie.canonicalizedDomain}
     * @public
     */
    cdomain() {
      return canonicalDomain(this.domain);
    }
    /**
     * Parses a string into a Cookie object.
     *
     * @remarks
     * Note: when parsing a `Cookie` header it must be split by ';' before each Cookie string can be parsed.
     *
     * @example
     * ```
     * // parse a `Set-Cookie` header
     * const setCookieHeader = 'a=bcd; Expires=Tue, 18 Oct 2011 07:05:03 GMT'
     * const cookie = Cookie.parse(setCookieHeader)
     * cookie.key === 'a'
     * cookie.value === 'bcd'
     * cookie.expires === new Date(Date.parse('Tue, 18 Oct 2011 07:05:03 GMT'))
     * ```
     *
     * @example
     * ```
     * // parse a `Cookie` header
     * const cookieHeader = 'name=value; name2=value2; name3=value3'
     * const cookies = cookieHeader.split(';').map(Cookie.parse)
     * cookies[0].name === 'name'
     * cookies[0].value === 'value'
     * cookies[1].name === 'name2'
     * cookies[1].value === 'value2'
     * cookies[2].name === 'name3'
     * cookies[2].value === 'value3'
     * ```
     *
     * @param str - The `Set-Cookie` header or a Cookie string to parse.
     * @param options - Configures `strict` or `loose` mode for cookie parsing
     */
    static parse(str, options) {
      return parse(str, options);
    }
    /**
     * Does the reverse of {@link Cookie.toJSON}.
     *
     * @remarks
     * Any Date properties (such as .expires, .creation, and .lastAccessed) are parsed via Date.parse, not tough-cookie's parseDate, since ISO timestamps are being handled at this layer.
     *
     * @example
     * ```
     * const json = JSON.stringify({
     *   key: 'alpha',
     *   value: 'beta',
     *   domain: 'example.com',
     *   path: '/foo',
     *   expires: '2038-01-19T03:14:07.000Z',
     * })
     * const cookie = Cookie.fromJSON(json)
     * cookie.key === 'alpha'
     * cookie.value === 'beta'
     * cookie.domain === 'example.com'
     * cookie.path === '/foo'
     * cookie.expires === new Date(Date.parse('2038-01-19T03:14:07.000Z'))
     * ```
     *
     * @param str - An unparsed JSON string or a value that has already been parsed as JSON
     */
    static fromJSON(str) {
      return fromJSON(str);
    }
  };
  _Cookie.cookiesCreated = 0;
  _Cookie.sameSiteLevel = {
    strict: 3,
    lax: 2,
    none: 1
  };
  _Cookie.sameSiteCanonical = {
    strict: "Strict",
    lax: "Lax",
    none: "None"
  };
  _Cookie.serializableProperties = [
    "key",
    "value",
    "expires",
    "maxAge",
    "domain",
    "path",
    "secure",
    "httpOnly",
    "extensions",
    "hostOnly",
    "pathIsDefault",
    "creation",
    "lastAccessed",
    "sameSite"
  ];
  var Cookie = _Cookie, MAX_TIME = 2147483647e3;
  function cookieCompare(a, b) {
    let cmp, aPathLen = a.path ? a.path.length : 0;
    if (cmp = (b.path ? b.path.length : 0) - aPathLen, cmp !== 0)
      return cmp;
    let aTime = a.creation && a.creation instanceof Date ? a.creation.getTime() : MAX_TIME, bTime = b.creation && b.creation instanceof Date ? b.creation.getTime() : MAX_TIME;
    return cmp = aTime - bTime, cmp !== 0 || (cmp = (a.creationIndex || 0) - (b.creationIndex || 0)), cmp;
  }
  function defaultPath(path) {
    if (!path || path.slice(0, 1) !== "/")
      return "/";
    if (path === "/")
      return path;
    let rightSlash = path.lastIndexOf("/");
    return rightSlash === 0 ? "/" : path.slice(0, rightSlash);
  }
  var IP_REGEX_LOWERCASE = /(?:^(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}$)|(?:^(?:(?:[a-f\d]{1,4}:){7}(?:[a-f\d]{1,4}|:)|(?:[a-f\d]{1,4}:){6}(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|:[a-f\d]{1,4}|:)|(?:[a-f\d]{1,4}:){5}(?::(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-f\d]{1,4}){1,2}|:)|(?:[a-f\d]{1,4}:){4}(?:(?::[a-f\d]{1,4}){0,1}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-f\d]{1,4}){1,3}|:)|(?:[a-f\d]{1,4}:){3}(?:(?::[a-f\d]{1,4}){0,2}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-f\d]{1,4}){1,4}|:)|(?:[a-f\d]{1,4}:){2}(?:(?::[a-f\d]{1,4}){0,3}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-f\d]{1,4}){1,5}|:)|(?:[a-f\d]{1,4}:){1}(?:(?::[a-f\d]{1,4}){0,4}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-f\d]{1,4}){1,6}|:)|(?::(?:(?::[a-f\d]{1,4}){0,5}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-f\d]{1,4}){1,7}|:)))$)/;
  function domainMatch(domain, cookieDomain, canonicalize) {
    if (domain == null || cookieDomain == null)
      return;
    let _str, _domStr;
    if (canonicalize !== !1 ? (_str = canonicalDomain(domain), _domStr = canonicalDomain(cookieDomain)) : (_str = domain, _domStr = cookieDomain), _str == null || _domStr == null)
      return;
    if (_str == _domStr)
      return !0;
    let idx = _str.lastIndexOf(_domStr);
    return idx <= 0 || _str.length !== _domStr.length + idx || _str.substring(idx - 1, idx) !== "." ? !1 : !IP_REGEX_LOWERCASE.test(_str);
  }
  function isLoopbackV4(address) {
    let octets = address.split(".");
    return octets.length === 4 && octets[0] !== void 0 && parseInt(octets[0], 10) === 127;
  }
  function isLoopbackV6(address) {
    return address === "::1";
  }
  function isNormalizedLocalhostTLD(lowerHost) {
    return lowerHost.endsWith(".localhost");
  }
  function isLocalHostname(host) {
    let lowerHost = host.toLowerCase();
    return lowerHost === "localhost" || isNormalizedLocalhostTLD(lowerHost);
  }
  function hostNoBrackets(host) {
    return host.length >= 2 && host.startsWith("[") && host.endsWith("]") ? host.substring(1, host.length - 1) : host;
  }
  function trimTrailingDots(host) {
    let end = host.length;
    for (; end > 0 && host[end - 1] === "."; )
      end--;
    return host.slice(0, end);
  }
  function isPotentiallyTrustworthy(inputUrl, allowSecureOnLocal = !0) {
    let url;
    if (typeof inputUrl == "string")
      try {
        url = new URL(inputUrl);
      } catch (e) {
        return !1;
      }
    else
      url = inputUrl;
    let scheme = url.protocol.replace(":", "").toLowerCase(), hostname = trimTrailingDots(hostNoBrackets(url.hostname));
    return scheme === "https" || scheme === "wss" ? !0 : allowSecureOnLocal ? IP_V4_REGEX_OBJECT.test(hostname) ? isLoopbackV4(hostname) : IP_V6_REGEX_OBJECT.test(hostname) ? isLoopbackV6(hostname) : isLocalHostname(hostname) : !1;
  }
  var defaultSetCookieOptions = {
    loose: !1,
    sameSiteContext: void 0,
    ignoreError: !1,
    http: !0
  }, defaultGetCookieOptions = {
    http: !0,
    expire: !0,
    allPaths: !1,
    sameSiteContext: void 0,
    sort: void 0
  }, SAME_SITE_CONTEXT_VAL_ERR = 'Invalid sameSiteContext option for getCookies(); expected one of "strict", "lax", or "none"';
  function getCookieContext(url) {
    if (url && typeof url == "object" && "hostname" in url && typeof url.hostname == "string" && "pathname" in url && typeof url.pathname == "string" && "protocol" in url && typeof url.protocol == "string") {
      let pathname = url.pathname;
      try {
        pathname = decodeURI(pathname);
      } catch (e) {
      }
      return {
        hostname: url.hostname,
        pathname,
        protocol: url.protocol
      };
    } else if (typeof url == "string") {
      let parsed = new URL(url), pathname = parsed.pathname;
      try {
        pathname = decodeURI(pathname);
      } catch (e) {
      }
      return {
        hostname: parsed.hostname,
        pathname,
        protocol: parsed.protocol
      };
    } else
      throw new ParameterError("`url` argument is not a string or URL.");
  }
  function checkSameSiteContext(value) {
    let context = value.toLowerCase();
    if (context === "none" || context === "lax" || context === "strict")
      return context;
  }
  function isSecurePrefixConditionMet(cookie) {
    return !(typeof cookie.key == "string" && cookie.key.toLowerCase().startsWith("__secure-")) || cookie.secure;
  }
  function isHostPrefixConditionMet(cookie) {
    return !(typeof cookie.key == "string" && cookie.key.toLowerCase().startsWith("__host-")) || !!(cookie.secure && cookie.hostOnly && cookie.path != null && cookie.path === "/" && !cookie.pathIsDefault);
  }
  function getNormalizedPrefixSecurity(prefixSecurity) {
    let normalizedPrefixSecurity = prefixSecurity.toLowerCase();
    switch (normalizedPrefixSecurity) {
      case PrefixSecurityEnum.STRICT:
      case PrefixSecurityEnum.SILENT:
      case PrefixSecurityEnum.DISABLED:
        return normalizedPrefixSecurity;
      default:
        return PrefixSecurityEnum.SILENT;
    }
  }
  var CookieJar = class _CookieJar {
    /**
     * Creates a new `CookieJar` instance.
     *
     * @remarks
     * - If a custom store is not passed to the constructor, an in-memory store ({@link MemoryCookieStore} will be created and used.
     * - If a boolean value is passed as the `options` parameter, this is equivalent to passing `{ rejectPublicSuffixes: <value> }`
     *
     * @param store - a custom {@link Store} implementation (defaults to {@link MemoryCookieStore})
     * @param options - configures how cookies are processed by the cookie jar
     */
    constructor(store, options) {
      var _a, _b, _c, _d, _e, _f;
      typeof options == "boolean" && (options = { rejectPublicSuffixes: options }), this.rejectPublicSuffixes = (_a = options == null ? void 0 : options.rejectPublicSuffixes) != null ? _a : !0, this.enableLooseMode = (_b = options == null ? void 0 : options.looseMode) != null ? _b : !1, this.allowSpecialUseDomain = (_c = options == null ? void 0 : options.allowSpecialUseDomain) != null ? _c : !0, this.allowSecureOnLocal = (_d = options == null ? void 0 : options.allowSecureOnLocal) != null ? _d : !0, this.enforceSecureOriginOnStorage = (_e = options == null ? void 0 : options.enforceSecureOriginOnStorage) != null ? _e : !0, this.prefixSecurity = getNormalizedPrefixSecurity(
        (_f = options == null ? void 0 : options.prefixSecurity) != null ? _f : "silent"
      ), this.store = store != null ? store : new MemoryCookieStore();
    }
    callSync(fn) {
      if (!this.store.synchronous)
        throw new Error(
          "CookieJar store is not synchronous; use async API instead."
        );
      let syncErr = null, syncResult, called = !1;
      try {
        fn.call(this, (error, result) => {
          called = !0, syncErr = error, syncResult = result;
        });
      } catch (err) {
        syncErr = err;
      }
      if (syncErr) throw syncErr;
      if (!called)
        throw new Error(
          "Store is marked synchronous but did not invoke its callback synchronously"
        );
      return syncResult;
    }
    /**
     * @internal No doc because this is the overload implementation
     */
    setCookie(cookie, url, options, callback) {
      var _a, _b, _c;
      typeof options == "function" && (callback = options, options = void 0);
      let promiseCallback = createPromiseCallback(callback), cb = promiseCallback.callback, context;
      try {
        if (typeof url == "string" && validate(
          isNonEmptyString(url),
          callback,
          safeToString(options)
        ), context = getCookieContext(url), typeof url == "function")
          return promiseCallback.reject(new Error("No URL was specified"));
        if (typeof options == "function" && (options = defaultSetCookieOptions), validate(typeof cb == "function", cb), !isNonEmptyString(cookie) && !isObject(cookie) && cookie instanceof String && cookie.length == 0)
          return promiseCallback.resolve(void 0);
      } catch (err) {
        return promiseCallback.reject(err);
      }
      let host = (_a = canonicalDomain(context.hostname)) != null ? _a : null, loose = (options == null ? void 0 : options.loose) || this.enableLooseMode, sameSiteContext = null;
      if (options != null && options.sameSiteContext && (sameSiteContext = checkSameSiteContext(options.sameSiteContext), !sameSiteContext))
        return promiseCallback.reject(new Error(SAME_SITE_CONTEXT_VAL_ERR));
      if (typeof cookie == "string" || cookie instanceof String) {
        let parsedCookie = Cookie.parse(cookie.toString(), { loose });
        if (!parsedCookie) {
          let err = new Error("Cookie failed to parse");
          return options != null && options.ignoreError ? promiseCallback.resolve(void 0) : promiseCallback.reject(err);
        }
        cookie = parsedCookie;
      } else if (!(cookie instanceof Cookie)) {
        let err = new Error(
          "First argument to setCookie must be a Cookie object or string"
        );
        return options != null && options.ignoreError ? promiseCallback.resolve(void 0) : promiseCallback.reject(err);
      }
      let now = (options == null ? void 0 : options.now) || /* @__PURE__ */ new Date();
      if (this.rejectPublicSuffixes && cookie.domain)
        try {
          let cdomain = cookie.cdomain();
          if ((typeof cdomain == "string" ? getPublicSuffix(cdomain, {
            allowSpecialUseDomain: this.allowSpecialUseDomain,
            ignoreError: options == null ? void 0 : options.ignoreError
          }) : null) == null && !IP_V4_REGEX_OBJECT.test(cdomain != null ? cdomain : "") && !IP_V6_REGEX_OBJECT.test(cdomain != null ? cdomain : "")) {
            let err = new Error("Cookie has domain set to a public suffix");
            return options != null && options.ignoreError ? promiseCallback.resolve(void 0) : promiseCallback.reject(err);
          }
        } catch (err) {
          return options != null && options.ignoreError ? promiseCallback.resolve(void 0) : (
            // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
            promiseCallback.reject(err)
          );
        }
      if (cookie.domain) {
        if (!domainMatch(host != null ? host : void 0, (_b = cookie.cdomain()) != null ? _b : void 0, !1)) {
          let err = new Error(
            `Cookie not in this host's domain. Cookie:${(_c = cookie.cdomain()) != null ? _c : "null"} Request:${host != null ? host : "null"}`
          );
          return options != null && options.ignoreError ? promiseCallback.resolve(void 0) : promiseCallback.reject(err);
        }
        cookie.hostOnly == null && (cookie.hostOnly = !1);
      } else
        cookie.hostOnly = !0, cookie.domain = host;
      if ((!cookie.path || cookie.path[0] !== "/") && (cookie.path = defaultPath(context.pathname), cookie.pathIsDefault = !0), this.enforceSecureOriginOnStorage && cookie.secure && !isPotentiallyTrustworthy(url, this.allowSecureOnLocal)) {
        let err = new Error(
          "Cookie is Secure but this is not a secure connection"
        );
        return options != null && options.ignoreError ? promiseCallback.resolve(void 0) : promiseCallback.reject(err);
      }
      if ((options == null ? void 0 : options.http) === !1 && cookie.httpOnly) {
        let err = new Error("Cookie is HttpOnly and this isn't an HTTP API");
        return options.ignoreError ? promiseCallback.resolve(void 0) : promiseCallback.reject(err);
      }
      if (cookie.sameSite !== "none" && cookie.sameSite !== void 0 && sameSiteContext && sameSiteContext === "none") {
        let err = new Error(
          "Cookie is SameSite but this is a cross-origin request"
        );
        return options != null && options.ignoreError ? promiseCallback.resolve(void 0) : promiseCallback.reject(err);
      }
      let ignoreErrorForPrefixSecurity = this.prefixSecurity === PrefixSecurityEnum.SILENT;
      if (!(this.prefixSecurity === PrefixSecurityEnum.DISABLED)) {
        let errorFound = !1, errorMsg;
        if (isSecurePrefixConditionMet(cookie) ? isHostPrefixConditionMet(cookie) || (errorFound = !0, errorMsg = "Cookie has __Host prefix but either Secure or HostOnly attribute is not set or Path is not '/'") : (errorFound = !0, errorMsg = "Cookie has __Secure prefix but Secure attribute is not set"), errorFound)
          return options != null && options.ignoreError || ignoreErrorForPrefixSecurity ? promiseCallback.resolve(void 0) : promiseCallback.reject(new Error(errorMsg));
      }
      let store = this.store;
      store.updateCookie || (store.updateCookie = async function(_oldCookie, newCookie, cb2) {
        return this.putCookie(newCookie).then(
          () => cb2 == null ? void 0 : cb2(null),
          (error) => cb2 == null ? void 0 : cb2(error)
        );
      });
      let withCookie = function(err, oldCookie) {
        if (err) {
          cb(err);
          return;
        }
        let next = function(err2) {
          err2 ? cb(err2) : typeof cookie == "string" ? cb(null, void 0) : cb(null, cookie);
        };
        if (oldCookie) {
          if (options && "http" in options && options.http === !1 && oldCookie.httpOnly) {
            err = new Error("old Cookie is HttpOnly and this isn't an HTTP API"), options.ignoreError ? cb(null, void 0) : cb(err);
            return;
          }
          cookie instanceof Cookie && (cookie.creation = oldCookie.creation, cookie.creationIndex = oldCookie.creationIndex, cookie.lastAccessed = now, store.updateCookie(oldCookie, cookie, next));
        } else
          cookie instanceof Cookie && (cookie.creation = cookie.lastAccessed = now, store.putCookie(cookie, next));
      };
      return store.findCookie(cookie.domain, cookie.path, cookie.key, withCookie), promiseCallback.promise;
    }
    /**
     * Synchronously attempt to set the {@link Cookie} in the {@link CookieJar}.
     *
     * <strong>Note:</strong> Only works if the configured {@link Store} is also synchronous.
     *
     * @remarks
     * - If successfully persisted, the {@link Cookie} will have updated
     *     {@link Cookie.creation}, {@link Cookie.lastAccessed} and {@link Cookie.hostOnly}
     *     properties.
     *
     * - As per the RFC, the {@link Cookie.hostOnly} flag is set if there was no `Domain={value}`
     *     attribute on the cookie string. The {@link Cookie.domain} property is set to the
     *     fully-qualified hostname of `currentUrl` in this case. Matching this cookie requires an
     *     exact hostname match (not a {@link domainMatch} as per usual)
     *
     * @param cookie - The cookie object or cookie string to store. A string value will be parsed into a cookie using {@link Cookie.parse}.
     * @param url - The domain to store the cookie with.
     * @param options - Configuration settings to use when storing the cookie.
     * @public
     */
    setCookieSync(cookie, url, options) {
      let setCookieFn = options ? this.setCookie.bind(this, cookie, url, options) : this.setCookie.bind(this, cookie, url);
      return this.callSync(setCookieFn);
    }
    /**
     * @internal No doc because this is the overload implementation
     */
    getCookies(url, options, callback) {
      var _a, _b, _c;
      typeof options == "function" ? (callback = options, options = defaultGetCookieOptions) : options === void 0 && (options = defaultGetCookieOptions);
      let promiseCallback = createPromiseCallback(callback), cb = promiseCallback.callback, context;
      try {
        typeof url == "string" && validate(isNonEmptyString(url), cb, url), context = getCookieContext(url), validate(
          isObject(options),
          cb,
          safeToString(options)
        ), validate(typeof cb == "function", cb);
      } catch (parameterError) {
        return promiseCallback.reject(parameterError);
      }
      let host = canonicalDomain(context.hostname), path = context.pathname || "/", potentiallyTrustworthy = isPotentiallyTrustworthy(
        url,
        this.allowSecureOnLocal
      ), sameSiteLevel = 0;
      if (options.sameSiteContext) {
        let sameSiteContext = checkSameSiteContext(options.sameSiteContext);
        if (sameSiteContext == null)
          return promiseCallback.reject(new Error(SAME_SITE_CONTEXT_VAL_ERR));
        if (sameSiteLevel = Cookie.sameSiteLevel[sameSiteContext], !sameSiteLevel)
          return promiseCallback.reject(new Error(SAME_SITE_CONTEXT_VAL_ERR));
      }
      let http = (_a = options.http) != null ? _a : !0, now = Date.now(), expireCheck = (_b = options.expire) != null ? _b : !0, allPaths = (_c = options.allPaths) != null ? _c : !1, store = this.store;
      function matchingCookie(c) {
        var _a2;
        if (c.hostOnly) {
          if (c.domain != host)
            return !1;
        } else if (!domainMatch(host != null ? host : void 0, (_a2 = c.domain) != null ? _a2 : void 0, !1))
          return !1;
        if (!allPaths && typeof c.path == "string" && !pathMatch(path, c.path) || c.secure && !potentiallyTrustworthy || c.httpOnly && !http)
          return !1;
        if (sameSiteLevel) {
          let cookieLevel;
          if (c.sameSite === "lax" ? cookieLevel = Cookie.sameSiteLevel.lax : c.sameSite === "strict" ? cookieLevel = Cookie.sameSiteLevel.strict : cookieLevel = Cookie.sameSiteLevel.none, cookieLevel > sameSiteLevel)
            return !1;
        }
        let expiryTime = c.expiryTime();
        return expireCheck && expiryTime != null && expiryTime <= now ? (store.removeCookie(c.domain, c.path, c.key, () => {
        }), !1) : !0;
      }
      return store.findCookies(
        host,
        allPaths ? null : path,
        this.allowSpecialUseDomain,
        (err, cookies) => {
          if (err) {
            cb(err);
            return;
          }
          if (cookies == null) {
            cb(null, []);
            return;
          }
          cookies = cookies.filter(matchingCookie), "sort" in options && options.sort !== !1 && (cookies = cookies.sort(cookieCompare));
          let now2 = /* @__PURE__ */ new Date();
          for (let cookie of cookies)
            cookie.lastAccessed = now2;
          cb(null, cookies);
        }
      ), promiseCallback.promise;
    }
    /**
     * Synchronously retrieve the list of cookies that can be sent in a Cookie header for the
     * current URL.
     *
     * <strong>Note</strong>: Only works if the configured Store is also synchronous.
     *
     * @remarks
     * - The array of cookies returned will be sorted according to {@link cookieCompare}.
     *
     * - The {@link Cookie.lastAccessed} property will be updated on all returned cookies.
     *
     * @param url - The domain to store the cookie with.
     * @param options - Configuration settings to use when retrieving the cookies.
     */
    getCookiesSync(url, options) {
      return this.callSync(this.getCookies.bind(this, url, options));
    }
    /**
     * @internal No doc because this is the overload implementation
     */
    getCookieString(url, options, callback) {
      typeof options == "function" && (callback = options, options = void 0);
      let promiseCallback = createPromiseCallback(callback), next = function(err, cookies) {
        err ? promiseCallback.callback(err) : promiseCallback.callback(
          null,
          cookies == null ? void 0 : cookies.sort(cookieCompare).map((c) => c.cookieString()).join("; ")
        );
      };
      return this.getCookies(url, options, next), promiseCallback.promise;
    }
    /**
     * Synchronous version of `.getCookieString()`. Accepts the same options as `.getCookies()` but returns a string suitable for a
     * `Cookie` header rather than an Array.
     *
     * <strong>Note</strong>: Only works if the configured Store is also synchronous.
     *
     * @param url - The domain to store the cookie with.
     * @param options - Configuration settings to use when retrieving the cookies.
     */
    getCookieStringSync(url, options) {
      var _a;
      return (_a = this.callSync(
        options ? this.getCookieString.bind(this, url, options) : this.getCookieString.bind(this, url)
      )) != null ? _a : "";
    }
    /**
     * @internal No doc because this is the overload implementation
     */
    getSetCookieStrings(url, options, callback) {
      typeof options == "function" && (callback = options, options = void 0);
      let promiseCallback = createPromiseCallback(
        callback
      ), next = function(err, cookies) {
        err ? promiseCallback.callback(err) : promiseCallback.callback(
          null,
          cookies == null ? void 0 : cookies.map((c) => c.toString())
        );
      };
      return this.getCookies(url, options, next), promiseCallback.promise;
    }
    /**
     * Synchronous version of `.getSetCookieStrings()`. Returns an array of strings suitable for `Set-Cookie` headers.
     * Accepts the same options as `.getCookies()`.
     *
     * <strong>Note</strong>: Only works if the configured Store is also synchronous.
     *
     * @param url - The domain to store the cookie with.
     * @param options - Configuration settings to use when retrieving the cookies.
     */
    getSetCookieStringsSync(url, options = {}) {
      var _a;
      return (_a = this.callSync(this.getSetCookieStrings.bind(this, url, options))) != null ? _a : [];
    }
    /**
     * @internal No doc because this is the overload implementation
     */
    serialize(callback) {
      let promiseCallback = createPromiseCallback(callback), type = this.store.constructor.name;
      isObject(type) && (type = null);
      let serialized = {
        // The version of tough-cookie that serialized this jar. Generally a good
        // practice since future versions can make data import decisions based on
        // known past behavior. When/if this matters, use `semver`.
        version: `tough-cookie@${version}`,
        // add the store type, to make humans happy:
        storeType: type,
        // CookieJar configuration:
        rejectPublicSuffixes: this.rejectPublicSuffixes,
        enableLooseMode: this.enableLooseMode,
        allowSpecialUseDomain: this.allowSpecialUseDomain,
        allowSecureOnLocal: this.allowSecureOnLocal,
        enforceSecureOriginOnStorage: this.enforceSecureOriginOnStorage,
        prefixSecurity: getNormalizedPrefixSecurity(this.prefixSecurity),
        // this gets filled from getAllCookies:
        cookies: []
      };
      return typeof this.store.getAllCookies != "function" ? promiseCallback.reject(
        new Error(
          "store does not support getAllCookies and cannot be serialized"
        )
      ) : (this.store.getAllCookies((err, cookies) => {
        if (err) {
          promiseCallback.callback(err);
          return;
        }
        if (cookies == null) {
          promiseCallback.callback(null, serialized);
          return;
        }
        serialized.cookies = cookies.map((cookie) => {
          let serializedCookie = cookie.toJSON();
          return delete serializedCookie.creationIndex, serializedCookie;
        }), promiseCallback.callback(null, serialized);
      }), promiseCallback.promise);
    }
    /**
     * Serialize the CookieJar if the underlying store supports `.getAllCookies`.
     *
     * <strong>Note</strong>: Only works if the configured Store is also synchronous.
     */
    serializeSync() {
      return this.callSync((callback) => {
        this.serialize(callback);
      });
    }
    /**
     * Alias of {@link CookieJar.serializeSync}. Allows the cookie to be serialized
     * with `JSON.stringify(cookieJar)`.
     */
    toJSON() {
      return this.serializeSync();
    }
    /**
     * Use the class method CookieJar.deserialize instead of calling this directly
     * @internal
     */
    async _importCookies(serialized) {
      let cookies;
      if (serialized && typeof serialized == "object" && inOperator("cookies", serialized) && Array.isArray(serialized.cookies) && (cookies = serialized.cookies), !cookies)
        throw new Error("serialized jar has no cookies array");
      for (let json2 of cookies) {
        let cookie = Cookie.fromJSON(json2);
        if (cookie) {
          let promiseCallback = createPromiseCallback();
          this.store.putCookie(cookie, promiseCallback.callback), await promiseCallback.promise;
        }
      }
    }
    /**
     *
     * @internal
     */
    _importCookiesSync(serialized) {
      let cookies;
      if (serialized && typeof serialized == "object" && inOperator("cookies", serialized) && Array.isArray(serialized.cookies) && (cookies = serialized.cookies), !cookies)
        throw new Error("serialized jar has no cookies array");
      for (let json2 of cookies) {
        let cookie = Cookie.fromJSON(json2);
        cookie && this.callSync((callback) => {
          this.store.putCookie(cookie, callback);
        });
      }
    }
    /**
     * @internal No doc because this is the overload implementation
     */
    clone(newStore, callback) {
      typeof newStore == "function" && (callback = newStore, newStore = void 0);
      let promiseCallback = createPromiseCallback(callback), cb = promiseCallback.callback;
      return this.serialize((err, serialized) => err ? promiseCallback.reject(err) : _CookieJar.deserialize(serialized != null ? serialized : "", newStore, cb)), promiseCallback.promise;
    }
    /**
     * @internal
     * @deprecated no longer used; implementation moved fully into `cloneSync`
     */
    _cloneSync(newStore) {
      let serialized = this.serializeSync();
      return _CookieJar.deserializeSync(serialized, newStore);
    }
    /**
     * Produces a deep clone of this CookieJar. Modifications to the original do
     * not affect the clone, and vice versa.
     *
     * <strong>Note</strong>: Only works if both the configured Store and destination
     * Store are synchronous.
     *
     * @remarks
     * - When no {@link Store} is provided, a new {@link MemoryCookieStore} will be used.
     *
     * - Transferring between store types is supported so long as the source
     *     implements `.getAllCookies()` and the destination implements `.putCookie()`.
     *
     * @param newStore - The target {@link Store} to clone cookies into.
     */
    cloneSync(newStore) {
      if (newStore && !newStore.synchronous)
        throw new Error(
          "CookieJar clone destination store is not synchronous; use async API instead."
        );
      let serialized = this.serializeSync();
      return newStore ? _CookieJar.deserializeSync(serialized, newStore) : _CookieJar.deserializeSync(serialized);
    }
    /**
     * @internal No doc because this is the overload implementation
     */
    removeAllCookies(callback) {
      let promiseCallback = createPromiseCallback(callback), cb = promiseCallback.callback, store = this.store;
      return typeof store.removeAllCookies == "function" && store.removeAllCookies !== Store.prototype.removeAllCookies ? (store.removeAllCookies(cb), promiseCallback.promise) : (store.getAllCookies((err, cookies) => {
        if (err) {
          cb(err);
          return;
        }
        if (cookies || (cookies = []), cookies.length === 0) {
          cb(null, void 0);
          return;
        }
        let completedCount = 0, removeErrors = [], removeCookieCb = function(removeErr) {
          if (removeErr && removeErrors.push(removeErr), completedCount++, completedCount === cookies.length) {
            removeErrors[0] ? cb(removeErrors[0]) : cb(null, void 0);
            return;
          }
        };
        cookies.forEach((cookie) => {
          store.removeCookie(
            cookie.domain,
            cookie.path,
            cookie.key,
            removeCookieCb
          );
        });
      }), promiseCallback.promise);
    }
    /**
     * Removes all cookies from the CookieJar.
     *
     * <strong>Note</strong>: Only works if the configured Store is also synchronous.
     *
     * @remarks
     * - This is a new backwards-compatible feature of tough-cookie version 2.5,
     *     so not all Stores will implement it efficiently. For Stores that do not
     *     implement `removeAllCookies`, the fallback is to call `removeCookie` after
     *     `getAllCookies`.
     *
     * - If `getAllCookies` fails or isn't implemented in the Store, an error is returned.
     *
     * - If one or more of the `removeCookie` calls fail, only the first error is returned.
     */
    removeAllCookiesSync() {
      this.callSync((callback) => {
        this.removeAllCookies(callback);
      });
    }
    /**
     * @internal No doc because this is the overload implementation
     */
    static deserialize(strOrObj, store, callback) {
      var _a;
      typeof store == "function" && (callback = store, store = void 0);
      let promiseCallback = createPromiseCallback(callback), serialized;
      if (typeof strOrObj == "string")
        try {
          serialized = JSON.parse(strOrObj);
        } catch (e) {
          return promiseCallback.reject(e instanceof Error ? e : new Error());
        }
      else
        serialized = strOrObj;
      let readSerializedProperty = (property) => serialized && typeof serialized == "object" && inOperator(property, serialized) ? serialized[property] : void 0, readSerializedBoolean = (property) => {
        let value = readSerializedProperty(property);
        return typeof value == "boolean" ? value : void 0;
      }, readSerializedString = (property) => {
        let value = readSerializedProperty(property);
        return typeof value == "string" ? value : void 0;
      }, jar = new _CookieJar(store, {
        rejectPublicSuffixes: readSerializedBoolean("rejectPublicSuffixes"),
        looseMode: readSerializedBoolean("enableLooseMode"),
        allowSpecialUseDomain: readSerializedBoolean("allowSpecialUseDomain"),
        allowSecureOnLocal: readSerializedBoolean("allowSecureOnLocal"),
        enforceSecureOriginOnStorage: readSerializedBoolean(
          "enforceSecureOriginOnStorage"
        ),
        prefixSecurity: getNormalizedPrefixSecurity(
          (_a = readSerializedString("prefixSecurity")) != null ? _a : "silent"
        )
      });
      return jar._importCookies(serialized).then(
        () => {
          promiseCallback.callback(null, jar);
        },
        (err) => {
          promiseCallback.callback(err);
        }
      ), promiseCallback.promise;
    }
    /**
     * A new CookieJar is created and the serialized {@link Cookie} values are added to
     * the underlying store. Each {@link Cookie} is added via `store.putCookie(...)` in
     * the order in which they appear in the serialization.
     *
     * <strong>Note</strong>: Only works if the configured Store is also synchronous.
     *
     * @remarks
     * - When no {@link Store} is provided, a new {@link MemoryCookieStore} will be used.
     *
     * - As a convenience, if `strOrObj` is a string, it is passed through `JSON.parse` first.
     *
     * @param strOrObj - A JSON string or object representing the deserialized cookies.
     * @param store - The underlying store to persist the deserialized cookies into.
     */
    static deserializeSync(strOrObj, store) {
      var _a;
      let serialized = typeof strOrObj == "string" ? JSON.parse(strOrObj) : strOrObj, readSerializedProperty = (property) => serialized && typeof serialized == "object" && inOperator(property, serialized) ? serialized[property] : void 0, readSerializedBoolean = (property) => {
        let value = readSerializedProperty(property);
        return typeof value == "boolean" ? value : void 0;
      }, readSerializedString = (property) => {
        let value = readSerializedProperty(property);
        return typeof value == "string" ? value : void 0;
      }, jar = new _CookieJar(store, {
        rejectPublicSuffixes: readSerializedBoolean("rejectPublicSuffixes"),
        looseMode: readSerializedBoolean("enableLooseMode"),
        allowSpecialUseDomain: readSerializedBoolean("allowSpecialUseDomain"),
        allowSecureOnLocal: readSerializedBoolean("allowSecureOnLocal"),
        enforceSecureOriginOnStorage: readSerializedBoolean(
          "enforceSecureOriginOnStorage"
        ),
        prefixSecurity: getNormalizedPrefixSecurity(
          (_a = readSerializedString("prefixSecurity")) != null ? _a : "silent"
        )
      });
      if (!jar.store.synchronous)
        throw new Error(
          "CookieJar store is not synchronous; use async API instead."
        );
      return jar._importCookiesSync(serialized), jar;
    }
    /**
     * Alias of {@link CookieJar.deserializeSync}.
     *
     * @remarks
     * - When no {@link Store} is provided, a new {@link MemoryCookieStore} will be used.
     *
     * - As a convenience, if `strOrObj` is a string, it is passed through `JSON.parse` first.
     *
     * @param jsonString - A JSON string or object representing the deserialized cookies.
     * @param store - The underlying store to persist the deserialized cookies into.
     */
    static fromJSON(jsonString, store) {
      return _CookieJar.deserializeSync(jsonString, store);
    }
  };

  // src/session.js
  var official = "https://hdrezka.ag", android = () => window.Lampa.Platform.is("android") && !!window.Lampa.Android;
  var sessions = new Map(), database;
  function forSite(origin) {
    if (!sessions.has(origin)) sessions.set(origin, createSession(origin));
    return sessions.get(origin);
  }
  // The login site stays the same when a trusted mirror takes first place.
  function accountSite(pool = sites()) {
    let owner = Lampa.Storage.get("hdrezka_tv_login_site", "");
    return android() && pool.includes(owner) ? owner : pool[0];
  }
  function openDatabase() {
    return new Promise((resolve, reject) => {
      let job = window.indexedDB.open("hdrezka-tv-2", 1);
      job.onupgradeneeded = () => job.result.createObjectStore("session");
      job.onblocked = job.onerror = () => reject(new Error("storage"));
      job.onsuccess = () => resolve(job.result);
    });
  }
  function transaction(db, operation) {
    return new Promise((resolve, reject) => {
      let tx = db.transaction("session", "readwrite"), result = operation(tx.objectStore("session"));
      tx.oncomplete = () => resolve(result.result);
      tx.onabort = tx.onerror = () => reject(new Error("storage"));
    });
  }
  function setCookieFields(headers) {
    let lines = [];
    for (let key of Object.keys(headers || {})) {
      if (key.toLowerCase() !== "set-cookie") continue;
      for (let value of [].concat(headers[key])) {
        if (typeof value !== "string") continue;
        // A combined header may also contain a comma inside Expires.
        for (let field of value.split(/\r?\n|,(?=\s*[^,;\s=]+=)/)) {
          let entry = Cookie.parse(field.trim());
          if (!entry) continue;
          if (typeof entry.maxAge === "number") {
            entry.expires = new Date(Math.min(864e13, Date.now() + 1e3 * Math.max(0, entry.maxAge)));
            entry.maxAge = null;
          }
          lines.push(entry);
        }
      }
    }
    return lines;
  }
  function liveCookies(jar, origin) {
    // Includes session cookies without Expires. tough-cookie discards expired entries.
    return jar.getCookiesSync(origin + "/", { allPaths: true });
  }
  function copyToMirror(entry, mirror, origin) {
    let copy = entry.clone();
    copy.domain = new URL(origin).hostname;
    copy.hostOnly = true;
    mirror.setCookieSync(copy, origin + "/", { ignoreError: true });
  }
  function createSession(host) {
    let record = host === official ? "primary" : host, localKey = "hdrezka-tv-2:" + record;
    let jar = new CookieJar(), mirrors = new Map(), user = "", password = "";
    let db, ready, generation = 0, writes = Promise.resolve(), saved = false, plain = false;
    function options(iv) {
      return { name: "AES-GCM", iv, additionalData: new TextEncoder().encode(host) };
    }
    function initSession() {
      return ready || (ready = restore());
    }
    function queue(fn) {
      let next = writes.then(fn, fn);
      writes = next.catch(() => {});
      return next;
    }
    async function restore() {
      let item;
      try {
        db = await (database || (database = openDatabase()));
        item = await transaction(db, store => store.get(record));
      } catch (e) {
        db = null;
      }
      try {
        if (!item) item = JSON.parse(window.localStorage.getItem(localKey));
        if (!item) return;
        let info;
        if (item.local) {
          info = item.local;
          plain = true;
        } else {
          let bytes = await crypto.subtle.decrypt(options(item.iv), item.key, item.data);
          info = JSON.parse(new TextDecoder().decode(bytes));
        }
        // 2.2.0 encrypted a standalone CookieJar under this same record key.
        let restored = CookieJar.deserializeSync(info.main || info), copies = new Map();
        let pool = sites();
        if (android() && Array.isArray(info.mirrors)) {
          for (let entry of info.mirrors) {
            if (entry.origin !== host && pool.includes(entry.origin))
              copies.set(entry.origin, CookieJar.deserializeSync(entry.jar));
          }
        }
        jar = restored;
        mirrors = copies;
        user = typeof info.user === "string" ? info.user : "";
        password = typeof info.password === "string" ? info.password : "";
        saved = true;
      } catch (e) {
        // An unavailable key or corrupt record must never enable cookie sharing.
        plain = false;
      }
    }
    async function removeStored() {
      if (db) await transaction(db, store => store.delete(record));
      try {
        window.localStorage.removeItem(localKey);
      } catch (e) {
        if (!db) throw new Error("storage");
      }
    }
    function snapshot(source, site) {
      return { cookies: liveCookies(source, site).map(c => c.toJSON()) };
    }
    async function persist() {
      saved = false;
      let info = {
        user, password, main: snapshot(jar, host),
        mirrors: Array.from(mirrors, ([origin, copy]) => ({ origin, jar: snapshot(copy, origin) }))
      };
      if (!user && !info.main.cookies.length && !mirrors.size) return removeStored();
      let item;
      if (!plain) {
        if (!db || !window.crypto || !crypto.subtle) throw new Error("storage");
        let key = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
        let iv = crypto.getRandomValues(new Uint8Array(12));
        let data = await crypto.subtle.encrypt(options(iv), key, new TextEncoder().encode(JSON.stringify(info)));
        item = { key, iv, data };
      } else {
        // Only after the user explicitly accepts the unencrypted storage warning.
        item = { local: info };
      }
      if (db) {
        await transaction(db, store => store.put(item, record));
        try { window.localStorage.removeItem(localKey); } catch (e) {}
      } else {
        window.localStorage.setItem(localKey, JSON.stringify(item));
      }
      saved = true;
    }
    async function saveChanges() {
      try {
        await persist();
      } catch (e) {
        // Never restore a previous account or revoked grants after a failed write.
        await removeStored();
      }
    }
    function saveLocally() {
      return queue(async () => {
        plain = true;
        try {
          await persist();
        } catch (e) {
          plain = false;
          throw new Error("storage");
        }
      });
    }
    function forget(all) {
      return initSession().then(() => queue(async () => {
        generation++;
        jar = new CookieJar();
        if (all) {
          mirrors.clear();
          user = password = "";
          saved = plain = false;
          await removeStored();
        } else {
          for (let site of mirrors.keys()) mirrors.set(site, new CookieJar());
          await saveChanges();
        }
      }));
    }
    function copySession(origin) {
      let copy = new CookieJar();
      for (let entry of liveCookies(jar, host)) copyToMirror(entry, copy, origin);
      mirrors.set(origin, copy);
    }
    function share(origin, allow) {
      return initSession().then(() => queue(async () => {
        if (!android() || origin === host || (allow && (host !== accountSite() || !sites().includes(origin))))
          throw new Error("changed");
        generation++;
        if (allow) copySession(origin);
        else mirrors.delete(origin);
        await saveChanges();
      }));
    }
    function status(site = host) {
      if (!android()) return "Cookies браузера";
      let source = site === host ? jar : mirrors.get(site);
      if (!source || !source.getCookieStringSync(site + "/")) return "Гостевой режим";
      if (!saved) return "Вход до закрытия приложения";
      return plain ? "Вход сохранён без шифрования" : "Вход сохранён на устройстве";
    }
    function sessionFor(origin, path, login2) {
      let id = generation, primary = origin === host, source = primary ? jar : mirrors.get(origin);
      let url = origin + path, cookie = !login2 && source ? source.getCookieStringSync(url) : "";
      return {
        cookie,
        async update(headers, credentials) {
          if (!cookie && !login2) return;
          let fields = android() ? setCookieFields(headers) : [];
          if (!fields.length && !login2) return;
          return queue(async () => {
            if (generation !== id || !sites().includes(origin) || accountSite() !== host) throw new Error("changed");
            let target = login2 ? new CookieJar() : source;
            for (let field of fields) {
              let entry = target.setCookieSync(field, url, { ignoreError: true });
              if (entry && primary && !login2) {
                for (let [site, copy] of mirrors) copyToMirror(entry, copy, site);
              }
            }
            if (login2) {
              if (android() && !target.getCookieStringSync(host + "/")) throw new Error("cookies");
              generation++;
              if (user && user !== credentials.login_name) {
                mirrors.clear();
                plain = false;
              }
              user = credentials.login_name;
              password = credentials.login_password;
              jar = target;
              for (let site of mirrors.keys()) copySession(site);
            }
            // Mirror replies only update that mirror's jar, never the main account.
            await saveChanges();
          });
        }
      };
    }
    return {
      host, initSession, status, forget, sessionFor, share, saveLocally,
      trusted: origin => origin === host || mirrors.has(origin),
      credentials: () => ({ user, password }),
      saved: () => saved,
      usesBackup: () => !db
    };
  }

  // src/http.js
  function originOf(value) {
    let host = String(value || "").trim().toLowerCase().replace(/^https:\/\//, "").replace(/\/+$/, "");
    return host.length > 253 || !/^[a-z0-9.-]+\.[a-z]{2,63}$/.test(host) || !host.split(".").every((p) => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(p)) ? "" : "https://" + host;
  }
  function sites() {
    let list = Lampa.Storage.get("hdrezka_tv_sites", []), valid = Array.isArray(list) ? list.map(originOf).filter(Boolean) : [];
    return valid.length ? [...new Set(valid)].slice(0, 9) : [official];
  }
  function form(params) {
    return Object.keys(params).map((k) => encodeURIComponent(k) + "=" + encodeURIComponent(params[k])).join("&");
  }
  function check(code, body) {
    let sample = typeof body == "string" ? body.slice(0, 5e4) : "";
    if (/anubis_challenge|<title[^>]*>[^<]*(не бот|captcha|verify|just a moment)|id=["']check-form["']/i.test(sample)) throw new Error("verify");
    if (code === 401 || /<title[^>]*>\s*Sign In/i.test(sample)) throw new Error("login");
    if (code === 403 || code === 429 || code === 451) throw new Error("denied");
    if (!code || code === 408 || code >= 500 && code <= 599) throw new Error("offline");
    if (code >= 400) throw new Error("unavailable");
  }
  function json(body) {
    if (body && typeof body == "object") return body;
    try {
      return JSON.parse(body);
    } catch (e) {
      throw new Error("format");
    }
  }
  function native(origin, path, data, session, login2, task) {
    return new Promise((resolve, reject) => {
      let pending = !0, timeout = login2 ? 15e3 : 8500;
      function stop(error, value) {
        pending && (pending = !1, clearTimeout(timer), error ? reject(error) : resolve(value));
      }
      let timer = setTimeout(() => stop(new Error("offline")), timeout + 200);
      task.abort = () => stop(new Error("cancel"));
      let url = origin + path, headers = { Referer: origin + "/", Origin: origin };
      data && (headers["Content-Type"] = "application/x-www-form-urlencoded; charset=UTF-8"), session.cookie && (headers.Cookie = session.cookie);
      let replyHeaders = !!(login2 || session.cookie), params = {
        url,
        timeout,
        headers,
        post_data: data || !1,
        dataType: replyHeaders ? "json" : "text",
        followRedirects: !replyHeaders,
        returnHeaders: replyHeaders
      };
      try {
        Lampa.Android.httpReq(params, {
          complite(result) {
            if (pending)
              try {
                replyHeaders && typeof result == "string" && !/^\s*\{/.test(result) && check(200, result);
                let obj = replyHeaders ? json(result) : result, wrapped = obj && typeof obj == "object" && "body" in obj;
                let code = Number(wrapped && (obj.statusCode || obj.status)) || 200;
                if (wrapped && obj.currentUrl && new URL(obj.currentUrl).origin !== origin || replyHeaders && code >= 300 && code < 400)
                  throw new Error("redirect");
                let body = wrapped ? obj.body : obj;
                check(code, body), stop(null, { body, headers: wrapped && obj.headers || {} });
              } catch (e) {
                stop(e);
              }
          },
          error(err) {
            try {
              check(Number(err && (err.status || err.statusCode)) || 0, err && err.responseText), stop(new Error("offline"));
            } catch (e) {
              stop(e);
            }
          }
        });
      } catch (e) {
        stop(new Error("native"));
      }
    });
  }
  async function web(origin, path, data, authenticated, task) {
    let control = new AbortController();
    task.abort = () => control.abort();
    let timer = setTimeout(task.abort, 1e4);
    try {
      let response, body;
      try {
        response = await fetch(origin + path, {
          method: data ? "POST" : "GET",
          body: data || void 0,
          headers: data ? { "Content-Type": "application/x-www-form-urlencoded" } : {},
          credentials: authenticated ? "include" : "omit",
          signal: control.signal,
          redirect: authenticated ? "error" : "follow",
          cache: "no-store",
          referrerPolicy: "no-referrer"
        }), body = await response.text();
      } catch (e) {
        throw new Error("offline");
      }
      return check(response.status, body), { body, headers: {} };
    } finally {
      clearTimeout(timer);
    }
  }
  async function send(origin, path, params, task, login2 = false) {
    let host = accountSite(), account = forSite(host);
    await account.initSession();
    if (accountSite() !== host || !sites().includes(origin)) throw new Error("changed");
    if (task.cancelled) throw new Error("cancel");
    let primary = origin === host;
    if (login2 && !primary) throw new Error("domain");
    let session = account.sessionFor(origin, path, login2), data = params ? form(params) : null;
    let webAuth = primary && (login2 || Lampa.Storage.get("hdrezka_tv_web_" + host, false));
    task.withCookies = android() ? !!session.cookie : !!webAuth;
    let response = android() ? await native(origin, path, data, session, login2, task) : await web(origin, path, data, webAuth, task);
    if (accountSite() !== host || !sites().includes(origin)) throw new Error("changed");
    if (task.cancelled) throw new Error("cancel");
    if (login2) {
      let accepted = json(response.body).success;
      if (accepted !== !0 && accepted !== 1 && accepted !== "1") throw new Error("rejected");
    }
    if (android() || login2) await session.update(response.headers, params);
    if (login2 && !android()) Lampa.Storage.set("hdrezka_tv_web_" + host, true);
    return response.body;
  }
  function login(host, name, password) {
    return send(host, "/ajax/login/", { login_name: name, login_password: password, login_not_save: 0 }, {}, true);
  }
  async function logout(host) {
    let account = forSite(host), path = "/logout/";
    await account.initSession();
    if (accountSite() !== host) throw new Error("changed");
    // Drop local access before waiting for a potentially unreachable site.
    let request = account.sessionFor(host, path, false);
    Lampa.Storage.set("hdrezka_tv_web_" + host, false);
    await account.forget(true);
    try {
      if (android()) await native(host, path, null, request, false, {});
      else await web(host, path, null, true, {});
    } catch (e) {
      throw new Error("localLogout");
    }
  }

  // src/catalog.js
  function html(raw) {
    let template = document.createElement("template");
    return template.innerHTML = String(raw || ""), template.content;
  }
  var text = (node) => node ? node.textContent.trim() : "", num = (node, attr) => Number(node.getAttribute("data-" + attr)) || 0, byNumber = (a, b) => a - b;
  function results(body, origin) {
    let doc = html(body), items = [], seen = /* @__PURE__ */ new Set();
    for (let a of doc.querySelectorAll('.b-search__section_list li a[href],li a[href$=".html"],.b-content__inline_item-link a[href]')) {
      let path;
      try {
        path = new URL(a.getAttribute("href"), origin).pathname;
      } catch (e) {
        continue;
      }
      if (!/^\/[a-z0-9_-]+\/(?:[a-z0-9_-]+\/)?\d+-[\w.-]+\.html$/i.test(path) || seen.has(path)) continue;
      let title = text(a.querySelector(".enty") || a);
      if (!title) continue;
      let year = path.match(/-(\d{4})(?:-[\w-]+)?\.html$/);
      seen.add(path), items.push({ path, title, year: year ? year[1] : "" });
    }
    if (!items.length && /<html|<form[^>]+loginForm/i.test(body) && !doc.querySelector(".b-search__section_list")) throw new Error("format");
    return { items };
  }
  function details(body, path) {
    let doc = html(body), init = String(body).match(/\.initCDN(Series|Movies)Events\(\s*(\d+)\s*,\s*(\d+)/i), tag = doc.querySelector('meta[property="og:type"]'), series = init ? init[1].toLowerCase() === "series" : !!(tag && tag.content === "video.tv_series" || doc.querySelector(".b-simple_episode__item") || path.startsWith("/series/")), id = Number(path.match(/\/(\d+)-[^/]+\.html$/)[1]);
    if (init && Number(init[2]) !== id) throw new Error("format");
    let voices = [];
    for (let n of doc.querySelectorAll("#translators-list [data-translator_id]")) {
      let key = num(n, "translator_id");
      if (!key || voices.some((v) => v.id === key)) continue;
      let title = (n.getAttribute("title") || text(n) || "Озвучка " + key).trim();
      voices.push({
        id: key,
        title,
        premium: n.classList.contains("b-prem_translator"),
        flags: { is_camrip: num(n, "camrip"), is_ads: num(n, "ads"), is_director: num(n, "director") }
      });
    }
    if (!voices.length && init && voices.push({ id: +init[3], title: "Основная" }), !voices.length) throw new Error(doc.querySelector("#loginForm") ? "login" : "unavailable");
    let fav = doc.querySelector("input#ctrl_favs");
    return { id, series, voices, favs: fav ? fav.value : "" };
  }
  function episodes(data) {
    let doc = html(data.episodes), map = /* @__PURE__ */ new Map();
    for (let n of doc.querySelectorAll("[data-season_id][data-episode_id]")) {
      let s = num(n, "season_id"), e = num(n, "episode_id");
      !Number.isInteger(s) || s < 0 || !Number.isInteger(e) || e <= 0 || (map.has(s) || map.set(s, /* @__PURE__ */ new Set()), map.get(s).add(e));
    }
    if (!map.size) throw new Error("unavailable");
    return { seasons: Array.from(map.keys()).sort(byNumber).map((id) => ({ id, episodes: Array.from(map.get(id)).sort(byNumber) })) };
  }
  function playlist(value) {
    if (typeof value != "string") return "";
    if (!value.startsWith("#")) return value;
    try {
      let payload = value.slice(2).split("//_//").map((part, i) => {
        if (!i) return part;
        let k = 0;
        for (; k + 4 <= part.length && k < 20 && /^[!@#$^]+$/.test(atob(part.slice(k, k + 4))); ) k += 4;
        return part.slice(k);
      }).join(""), bytes = atob(payload);
      return new TextDecoder().decode(Uint8Array.from(bytes, (c) => c.charCodeAt(0)));
    } catch (e) {
      return "";
    }
  }
  function media(raw) {
    let url = String(raw || "").trim();
    return /^https?:\/\/[a-z0-9.-]+(?::\d+)?\/[^<>"'\s\\]+$/i.test(url) ? url : "";
  }
  function sources(data) {
    let quality = {}, subtitles = [], groups = playlist(data.url).split(/,\s*(?=\[)/);
    for (let group of groups) {
      let m = group.match(/^\s*\[([^\]]+)\]\s*(.*)$/), label = m ? m[1].replace(/<[^>]*>/g, "").trim() : "Авто";
      if (m && !/^\d{3,4}p[\w +.-]{0,20}$/i.test(label)) continue;
      let urls = (m ? m[2] : group).split(/\s+or\s+/).map(media).filter(Boolean);
      urls.length && (quality[label] = urls.find((u) => /\.mp4(?:\?|$)/i.test(u)) || urls[0]);
    }
    if (!Object.keys(quality).length) throw new Error("unavailable");
    return String(data.subtitle || "").split(/,\s*(?=\[)/).forEach((track) => {
      let m = track.match(/^\[([^\]]+)\](.+)$/);
      m && media(m[2]) && subtitles.push({ label: m[1], url: media(m[2]) });
    }), { quality, subtitles };
  }
  function catalog() {
    let pool = sites(), current = 0, cache = /* @__PURE__ */ new Map();
    async function run(origin, route, params, task) {
      if (route === "search") return results(await send(origin, "/engine/ajax/search.php", { q: params.q }, task), origin);
      let key = origin + params.path;
      if (!cache.has(key)) {
        let page = await send(origin, params.path, null, task);
        cache.set(key, details(page, params.path));
      }
      let card = cache.get(key);
      if (route === "info") return card;
      let voice = card.voices.find((v) => v.id === params.voice);
      if (!voice) throw new Error("unavailable");
      let args = { id: card.id, translator_id: voice.id };
      route === "episodes" ? args.action = "get_episodes" : (card.favs && (args.favs = card.favs), card.series ? Object.assign(args, { season: params.season, episode: params.episode, action: "get_stream" }) : Object.assign(args, voice.flags, { action: "get_movie" }));
      let data = json(await send(origin, "/ajax/get_cdn_series/", args, task));
      if (!data || !data.success) throw new Error("unavailable");
      return route === "episodes" ? episodes(data) : sources(data);
    }
    return {
      site: () => pool[current],
      request(route, params, ok, fail) {
        let task = { cancelled: !1 };
        async function attempt() {
          let start = current;
          for (let i = 0; i < pool.length; i++) {
            if (task.cancelled) throw new Error("cancel");
            let next = (start + i) % pool.length;
            try {
              let result = await run(pool[next], route, params, task);
              if (task.cancelled) throw new Error("cancel");
              if (current !== next) Lampa.Noty.show("HDRezka • " + pool[next].slice(8) + (task.withCookies ? " • с cookies" : " • гостевой режим"));
              current = next;
              return result;
            } catch (e) {
              if (e.message !== "offline" || i + 1 === pool.length) throw e;
            }
          }
        }
        return attempt().then((result) => {
          task.cancelled || ok(result);
        }, (e) => {
          task.cancelled || fail(e.message);
        }), { clear() {
          task.cancelled = !0, task.abort && task.abort();
        } };
      }
    };
  }

  // src/settings.js
  function escapeText(text2) {
    return String(text2 || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function menu(title, items, back) {
    Lampa.Select.show({ title, items, onBack: back, onSelect: (item) => item.run() });
  }
  function website(site, query, path) {
    let url = site + (path || "/search/?do=search&subaction=search&q=" + encodeURIComponent(query));
    if (android() && Lampa.Android.openBrowser && window.AndroidJS && window.AndroidJS.openBrowser)
      Lampa.Android.openBrowser(url);
    else {
      let tab = window.open(url, "_blank");
      tab ? tab.opener = null : Lampa.Noty.show("Разрешите открывать ссылки в браузере");
    }
  }
  var voiceKey = "hdrezka_voice_name", preferredVoice = () => String(Lampa.Storage.get(voiceKey, "") || "").trim(), errors = {
    offline: "Нет ответа сайта. В браузере запрос также может блокировать CORS.",
    rejected: "HDRezka не подтвердил вход. Проверьте данные на сайте.",
    denied: "Сайт отказал в доступе. Откройте его в браузере.",
    verify: "Сайт запросил проверку. Вход из внешнего браузера в Lampa не переносится.",
    redirect: "Сайт перенаправил запрос. Вход не подтверждён.",
    cookies: "Приложение не вернуло cookies входа. Проверьте версию Lampa.",
    localLogout: "Данные удалены на устройстве. Сайт не подтвердил выход.",
    format: "Сайт вернул неожиданный ответ.",
    domain: "Основной адрес изменился. Откройте аккаунт заново.",
    changed: "Основной адрес изменился. Повторите действие.",
    storage: "Нет доступа к локальному хранилищу."
  };
  function settings(icon) {
    let L = Lampa;
    if (!L.SettingsApi || !L.Input) return;
    let labels = {}, name = (site) => site.slice(8), notice = (msg) => L.Noty.show(msg), pending = !1;
    L.SettingsApi.addComponent({ component: "hdrezka", name: "HDRezka", icon });
    function refresh() {
      let pool = sites(), session = forSite(accountSite(pool)), user = session.credentials().user;
      if (labels.main) labels.main.text(name(pool[0]));
      if (labels.mirrors) labels.mirrors.text(pool.length > 1 ? pool.slice(1).map(name).join(" → ") : "Нет резервных адресов");
      if (labels.account) labels.account.text(pending ? "Подождите…" : (user ? user + " • " : "") + session.status(pool[0]));
      if (labels.voice) labels.voice.text(preferredVoice() || "Без предпочтений");
    }
    function option(id, label, description, open) {
      L.SettingsApi.addParam({
        component: "hdrezka",
        param: { name: "hdrezka_tv_" + id, type: "button" },
        field: { name: label, description },
        onRender(item) {
          labels[id] = $('<div class="settings-param__value"></div>').appendTo(item), refresh(), item.on("hover:enter", () => {
            pending || open();
          });
        }
      });
    }
    function back() {
      L.Controller.toggle("settings_component"), refresh();
    }
    function input(title, value, save, cancel = back, secret = !1) {
      back(), L.Input.edit(
        { title, value, free: !0, nosave: !0, confirmOnly: !0, nomic: !0, password: secret, keyboard: secret ? "lampa" : void 0, onCancel: cancel },
        (raw) => save(String(raw || ""))
      );
    }
    function store(pool) {
      let session = forSite(accountSite());
      let owner = pool.includes(session.host) && session.trusted(pool[0]) ? session.host : pool[0];
      for (let site of sites()) {
        if (!pool.includes(site) && site !== session.host && session.trusted(site))
          session.share(site, false).catch(() => notice(errors.storage));
      }
      L.Storage.set("hdrezka_tv_sites", pool);
      L.Storage.set("hdrezka_tv_login_site", owner);
      forSite(owner).initSession().then(refresh);
      refresh();
    }
    function edit(index) {
      let pool = sites(), finish = index === 0 ? back : mirrors;
      input(index === 0 ? "Основной адрес" : "Зеркало HDRezka", pool[index] || "", value => {
        let origin = originOf(value);
        if (!origin) notice("Укажите HTTPS-домен без пути, порта и параметров");
        else if (pool.some((v, i) => v === origin && index !== i)) notice("Этот адрес уже есть в списке");
        else if (pool[index] !== origin) {
          pool[index] = origin;
          store(pool);
          if (index && android() && !forSite(accountSite()).trusted(origin)) return confirmMirror(origin);
        }
        finish();
      }, finish);
    }
    async function primary() {
      let current = sites()[0], key = "hdrezka_tv_previous_main", previous = originOf(L.Storage.get(key, "")), items = [{ title: "Изменить адрес", subtitle: current, run: () => edit(0) }], shown = new Set([current]);
      let session = forSite(accountSite());
      await session.initSession();
      if (current !== sites()[0] || session.host !== accountSite()) return back();
      if (current !== session.host) items.push(mirrorOption(session, current, back));
      function add(host, title, subtitle) {
        if (!host || shown.has(host)) return;
        shown.add(host);
        items.push({ title, subtitle, run: () => {
          let pool = sites();
          if (pool[0] !== current) return notice(errors.changed), back();
          L.Storage.set(key, current);
          let index = pool.indexOf(host);
          if (index > 0) pool[index] = current;
          pool[0] = host;
          store(pool);
          back();
        } });
      }
      add(previous, "Вернуть " + name(previous), "Предыдущий основной адрес");
      add("https://kvk.zone", "kvk.zone", "Как в «Онлайн Мод» без прокси. Владелец домена не проверен.");
      add("https://rezka.ag", "rezka.ag", "Прямое подключение без прокси");
      add(official, "Вернуть " + name(official), "Исходный адрес плагина");
      menu("Основной адрес", items, back);
    }
    function confirmMirror(site, finish = mirrors) {
      let session = forSite(accountSite());
      menu("Cookies • " + name(site), [
        { title: "Оставить гостевой режим", run: finish },
        { title: "Разрешить передачу cookies", subtitle: name(site) + " получит доступ к аккаунту " + name(session.host) + ". Разрешайте только доверенным зеркалам.", run: () => {
          perform(() => session.share(site, true), () => "Cookies разрешены для " + name(site), () => afterSave(session, finish));
        } }
      ], finish);
    }
    function mirrorOption(session, site, finish) {
      if (!session.trusted(site)) return { title: "Передавать cookies", subtitle: "Для входа через " + name(session.host), run: () => confirmMirror(site, finish) };
      return { title: "Отключить передачу cookies", subtitle: "Удалить копию для " + name(site), run: () => {
        perform(() => session.share(site, false), () => "Cookies зеркала удалены", () => {
          if (sites()[0] === site) store(sites());
          finish();
        });
      } };
    }
    async function mirrors() {
      let pool = sites(), session = forSite(accountSite(pool));
      await session.initSession();
      if (session.host !== accountSite() || pool.join() !== sites().join()) return back();
      let items = pool.slice(1).map((site, n) => ({
        title: n + 1 + ". " + name(site),
        subtitle: site === session.host ? "Сайт входа" : session.trusted(site) ? "Передача cookies разрешена" : "Гостевой режим",
        run: () => {
          let i = n + 1;
          function change(pos) {
            pool.splice(i, 1);
            if (pos >= 0) pool.splice(pos, 0, site);
            store(pool);
            mirrors();
          }
          let choices = [];
          if (android() && site !== session.host) choices.push(mirrorOption(session, site, mirrors));
          choices.push({ title: "Изменить", run: () => edit(i) });
          choices.push({ title: "Сделать основным", subtitle: session.trusted(site) ? "Сайт входа • " + name(session.host) : "Отдельный аккаунт для этого адреса", run: () => {
            [pool[0], pool[i]] = [pool[i], pool[0]];
            store(pool);
            back();
          } });
          if (i > 1) choices.push({ title: "Выше", run: () => change(i - 1) });
          if (i < pool.length - 1) choices.push({ title: "Ниже", run: () => change(i + 1) });
          choices.push({ title: "Удалить", run: () => change(-1) });
          menu(name(site), choices, mirrors);
        }
      }));
      if (pool[0] !== session.host) {
        let option = mirrorOption(session, pool[0], mirrors);
        items.push({ title: "Основной адрес • " + name(pool[0]), subtitle: option.title, run: option.run });
      }
      if (pool.length < 9) items.push({ title: "Добавить зеркало", subtitle: "Только доверенный HTTPS-адрес", run: () => edit(pool.length) });
      menu("Резервные зеркала • по порядку", items, back);
    }
    async function perform(action, done, after) {
      pending = true;
      back();
      try {
        await action();
        notice(done());
      } catch (e) {
        notice(errors[e.message] || "Операция не подтверждена");
        return;
      } finally {
        pending = false;
        refresh();
      }
      if (after) after();
    }
    function afterSave(session, finish = back) {
      if (session.saved()) return finish();
      let warning = session.usesBackup() ? "Логин, пароль и cookies попадут в хранилище и резервные копии Lampa." : "Логин, пароль и cookies будут храниться открыто на этом устройстве.";
      menu("Защищённое сохранение недоступно", [
        { title: "Только до закрытия приложения", run: finish },
        { title: "Сохранить без шифрования", subtitle: warning, run: () => perform(session.saveLocally, () => "Сохранено без шифрования", finish) }
      ], finish);
    }
    function signIn(session, passwordOnly = false) {
      let host = session.host, saved = session.credentials();
      function enterPassword(value) {
        let user = value.trim();
        if (!user) return back();
        input("Пароль • " + name(host), user === saved.user ? saved.password : "", password => {
          if (!password) return back();
          menu("Вход • " + name(host), [
            { title: android() ? "Получить куки" : "Войти", subtitle: "Отправить данные на " + name(host) + " и сохранить на этом устройстве", run: () => {
              perform(() => login(host, user, password), () => session.status(), () => afterSave(session));
            } },
            { title: "Отмена", run: back }
          ], back);
        }, back, true);
      }
      if (passwordOnly && saved.user) enterPassword(saved.user);
      else input("Почта или логин • " + name(host), saved.user, enterPassword);
    }
    async function account() {
      let host = accountSite(), session = forSite(host);
      await session.initSession();
      if (accountSite() !== host) return refresh();
      let saved = session.credentials(), items = [
        { title: "Войти на " + name(host), subtitle: "Пароль получит этот сайт. Входите только на доверенном домене.", run: () => signIn(session) },
        { title: "Логин", subtitle: escapeText(saved.user) || "Не указан", run: () => signIn(session) },
        { title: "Пароль", subtitle: saved.password ? "••••••••" : "Не указан", run: () => signIn(session, true) }
      ];
      if (!session.saved() && saved.user) items.push({ title: "Сохранить на устройстве", run: () => afterSave(session) });
      if (android()) {
        items.push({ title: "Вход на зеркалах", subtitle: "Выберите зеркало и разрешите передачу cookies", run: mirrors });
        items.push({
          title: "Очистить сохранённые cookies",
          subtitle: "Удалить cookies сайта и зеркал. Логин и пароль останутся.",
          run: () => perform(() => session.forget(false), () => "Локальные cookies удалены")
        });
      }
      items.push({ title: "Выйти из аккаунта", subtitle: "Удалить логин, пароль и cookies для " + name(host) + " и его зеркал", run: () => perform(() => logout(host), () => "Вы вышли из аккаунта") });
      items.push({ title: "Открыть сайт", subtitle: name(host), run: () => {
        back();
        website(host, "", "/");
      } });
      menu("HDRezka • Аккаунт", items, back);
    }
    option("main", "Основной адрес", "Первый адрес для поиска и просмотра.", primary);
    option("mirrors", "Резервные зеркала", android() ? "Для входа разрешите cookies в меню доверенного зеркала." : "Браузер не переносит cookies между сайтами.", mirrors);
    option("account", "Аккаунт", "Вход, выход и cookies HDRezka. Версия плагина 2.3.0.", account);
    option("voice", "Предпочитаемая озвучка", "Введите часть названия. Совпадение будет выделено в списке.", () => {
      input("Название озвучки", preferredVoice(), v => {
        L.Storage.set(voiceKey, v.trim().slice(0, 100));
        back();
      });
    });
    forSite(accountSite()).initSession().then(refresh);
  }

  // src/plugin.js
  (function() {
    "use strict";
    if (!window.Lampa || window.hdrezkaLampaReady) return;
    window.hdrezkaLampaReady = !0;
    var L = window.Lampa, icon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="4" width="20" height="16" rx="4"/><path d="M10 9v6l5-3z" fill="currentColor" stroke-linejoin="round"/></svg>';
    function watch(movie, context) {
      var name = movie.title || movie.name || movie.original_title || movie.original_name || "", original = movie.original_title || movie.original_name || name, year = String(movie.release_date || movie.first_air_date || "").slice(0, 4), query = name, client = catalog(), request = client.request, errors2 = {
        offline: android() ? "Нет ответа от основного сайта и зеркал" : "Нет ответа • возможна блокировка CORS в браузере",
        native: "Обновите приложение Lampa для Android",
        denied: "HDRezka ограничил доступ",
        redirect: "Сайт перенаправил запрос на другой домен",
        verify: "HDRezka требует проверки в браузере",
        login: "Требуется вход • Настройки → HDRezka → Аккаунт",
        changed: "Настройки сменились • Откройте карточку заново",
        unavailable: "Нет доступного видео для этого варианта",
        network: "HDRezka не отвечает или ограничивает доступ",
        format: "Не удалось прочитать ответ HDRezka",
        invalid: "Проверьте название и параметры серии"
      };
      function exit() {
        context.onBack ? context.onBack() : L.Controller.toggle("content");
      }
      function openSite(path) {
        return {
          title: "Открыть на HDRezka",
          subtitle: "В браузере",
          run: function() {
            L.Controller.toggle("content"), website(client.site(), query, path);
          }
        };
      }
      function failure(code, path, retry, back) {
        var items = [openSite(path), { title: "Повторить", run: retry }];
        items.push({ title: "Назад", run: back }), menu(errors2[code] || errors2.format, items, back);
      }
      function load(route, params, label, ok, back) {
        var canceled = !1, net;
        L.Modal.open({
          title: "HDRezka",
          size: "small",
          html: $("<div></div>").text(label + "…"),
          onBack: function() {
            canceled = !0, net && net.clear(), L.Modal.close(), back();
          }
        }), net = request(route, params, function(data) {
          canceled || (L.Modal.close(), ok(data));
        }, function(code) {
          canceled || (L.Modal.close(), failure(code, params.path, function() {
            load(route, params, label, ok, back);
          }, back));
        });
      }
      function search(text2) {
        query = text2, load("search", { q: query }, "Ищем «" + query + "»", function(data) {
          var results2 = data.items;
          if (!results2.length && query === name && original !== name) return search(original);
          results2.sort(function(a, b) {
            function rank(row) {
              return (row.year && row.year === year ? 2 : 0) + (row.title.toLowerCase() === query.toLowerCase() ? 1 : 0);
            }
            return rank(b) - rank(a);
          });
          function showResults() {
            var items = results2.map(function(row) {
              var kind = {
                films: "Фильм",
                series: "Сериал",
                cartoons: "Мультфильм",
                animation: "Аниме"
              }[row.path.split("/")[1]] || "";
              return {
                title: escapeText(row.title),
                subtitle: [kind, row.year].filter(Boolean).join(" • "),
                run: function() {
                  info(row, showResults);
                }
              };
            });
            original && original !== query && items.push({
              title: "По оригинальному названию",
              subtitle: escapeText(original),
              run: function() {
                search(original);
              }
            }), L.Input && L.Input.edit && items.push({
              title: "Изменить запрос",
              run: function() {
                L.Controller.toggle("content"), L.Input.edit({
                  title: "Поиск HDRezka",
                  value: query,
                  free: !0,
                  nosave: !0,
                  confirmOnly: !0,
                  onCancel: showResults
                }, function(value) {
                  value && value.trim() ? search(value.trim()) : showResults();
                });
              }
            }), items.push(openSite()), menu(results2.length ? "HDRezka • " + query + " • " + client.site().slice(8) : "Ничего не найдено • " + query, items, exit);
          }
          showResults();
        }, exit);
      }
      function info(row, back) {
        load("info", { path: row.path }, "Получаем озвучки", function(data) {
          function chooseVoice(voice, previous) {
            var params = { path: row.path, voice: voice.id };
            if (!data.series) return stream(row, params, null, previous);
            load("episodes", params, "Получаем список серий", function(res) {
              function seasons() {
                var items = res.seasons.map(function(season) {
                  return {
                    title: "Сезон " + season.id,
                    subtitle: "Серий: " + season.episodes.length,
                    selected: season.id === context.season,
                    run: function() {
                      episodes2(season, seasons);
                    }
                  };
                });
                menu("HDRezka • Сезон", items, previous);
              }
              function episodes2(season, parent) {
                function list() {
                  var items = season.episodes.map(function(id) {
                    return {
                      title: "Серия " + id,
                      selected: season.id === context.season && id === context.episode,
                      run: function() {
                        stream(row, {
                          path: row.path,
                          voice: voice.id,
                          season: season.id,
                          episode: id
                        }, season, list);
                      }
                    };
                  });
                  menu("Сезон " + season.id + " • " + voice.title, items, parent);
                }
                list();
              }
              res.seasons.length === 1 ? episodes2(res.seasons[0], previous) : seasons();
            }, previous);
          }
          function voices() {
            var wanted = preferredVoice().toLowerCase(), selected = !1;
            menu("HDRezka • Озвучка", data.voices.map(function(voice) {
              var match = !selected && !!wanted && voice.title.toLowerCase().indexOf(wanted) !== -1;
              return match && (selected = !0), {
                title: escapeText(voice.title),
                selected: match,
                subtitle: voice.premium ? "Premium • Доступ проверяет HDRezka" : "",
                run: function() {
                  chooseVoice(voice, voices);
                }
              };
            }), back);
          }
          data.voices.length === 1 && !data.voices[0].premium ? chooseVoice(data.voices[0], back) : voices();
        }, back);
      }
      function stream(row, params, season, back) {
        load("stream", params, "Получаем видео", function(video) {
          function apply(cell, data) {
            var levels = Object.keys(data.quality).sort(function(a, b) {
              return parseInt(b, 10) - parseInt(a, 10);
            });
            cell.url = data.quality[levels[0]], cell.quality = data.quality, cell.subtitles = data.subtitles.map(function(sub) {
              return { label: escapeText(sub.label), url: sub.url };
            });
          }
          function entry(id) {
            var hash = season ? [season.id, id, original].join("") : original, cell = { title: escapeText(row.title), card: movie };
            if (season && (cell.season = season.id, cell.episode = id, cell.title += " • Сезон " + season.id + " • Серия " + id), L.Timeline && L.Timeline.view) {
              var link = L.Timeline.link && L.Timeline.link(movie, cell.season, cell.episode);
              cell.timeline = L.Timeline.view(L.Utils.hash(hash), link);
            }
            return !season || id === params.episode ? apply(cell, video) : cell.url = function(done) {
              var next = { path: row.path, voice: params.voice, season: season.id, episode: id }, current = L.Player.playdata && L.Player.playdata();
              function stale() {
                return L.Player.opened && !L.Player.opened() || current && L.Player.playdata() !== current;
              }
              request("stream", next, function(data) {
                stale() || (apply(cell, data), done());
              }, function(code) {
                stale() || (L.Player.close && L.Player.close(), failure(code, row.path, function() {
                  stream(row, next, season, back);
                }, back));
              });
            }, cell;
          }
          var playlist2 = season ? season.episodes.map(entry) : [entry()], first = season ? playlist2[season.episodes.indexOf(params.episode)] : playlist2[0];
          L.Controller.toggle("content"), movie.id && L.Favorite && L.Favorite.add && L.Favorite.add("history", movie, 100), L.Player.play(first), L.Player.playlist && L.Player.playlist(playlist2);
        }, back);
      }
      search(query);
    }
    function init() {
      settings(icon), L.Listener.follow("full", function(event) {
        if (!(event.type !== "complite" || !event.data || !event.data.movie)) {
          var root = event.body ? $(event.body) : $(event.object.activity.render());
          if (!root.find(".view--hdrezka").length) {
            var button = $('<div class="full-start__button selector view--hdrezka" data-subtitle="Фильмы и сериалы онлайн">' + icon + "<span>HDRezka</span></div>");
            button.on("hover:enter", function(e, context) {
              watch(event.data.movie, context || {});
            });
            var area = root.find(".buttons--container").first(), torrent = root.find(".view--torrent").first();
            area.length ? area.prepend(button) : torrent.length ? torrent.after(button) : root.find(".full-start-new__buttons, .full-start__buttons").first().prepend(button);
          }
        }
      });
    }
    window.appready ? init() : L.Listener.follow("app", function(e) {
      e.type === "ready" && init();
    });
  })();
})();

/*
tough-cookie
Copyright (c) 2015, Salesforce.com, Inc.
All rights reserved.

Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.

2. Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.

3. Neither the name of Salesforce.com nor the names of its contributors may be used to endorse or promote products derived from this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

tldts
Copyright (c) 2017 Thomas Parisot, 2018 Rémi Berson

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and
associated documentation files (the "Software"), to deal in the Software without restriction,
including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense,
and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so,
subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
 WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

tldts-core
Copyright (c) 2017 Thomas Parisot, 2018 Rémi Berson

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and
associated documentation files (the "Software"), to deal in the Software without restriction,
including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense,
and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so,
subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
 WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

*/
