
/* ===== Bản tĩnh tiếng Việt: thay các phần cần máy chủ bằng bộ nhớ trình duyệt ===== */
function pv() {}
function setCookie(k, v) { try { localStorage.setItem('durandal' + k, String(v)); } catch (e) {} }
function getCookie(k) { try { return localStorage.getItem('durandal' + k); } catch (e) { return null; } }
function delCookie(k) { try { localStorage.removeItem('durandal' + k); } catch (e) {} }
function viAchLoad() { try { return JSON.parse(localStorage.getItem('durandal_achievements')) || []; } catch (e) { return []; } }
function post_achievement(code, ok) {
  var got = viAchLoad();
  if (code === 'GET_AWARD_CN') {
    ajax_answer_achievement = { retcode: -200 };
  } else if (code === 'LOAD') {
    var total = 0, id;
    for (id in VI_ACH.info) total++;
    ajax_answer_achievement = {
      retcode: 1,
      progress: got.length / total,
      achievement: got.map(function (i) { return { achievement: i, text: VI_ACH.info[i][0], image: VI_ACH.info[i][1] }; }),
      portrait: VI_ACH.portraits.filter(function (p) { return !p.need || got.indexOf(p.need) >= 0; })
    };
  } else {
    var a = VI_ACH.codes[code];
    if (a && got.indexOf(a) < 0) { got.push(a); try { localStorage.setItem('durandal_achievements', JSON.stringify(got)); } catch (e) {} }
    ajax_answer_achievement = { retcode: 1 };
  }
  if (ok) setTimeout(ok, 0);
}
