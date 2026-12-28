const LANG = JSON.parse(localStorage.getItem('psm') || '{}').lang || 'vi',
  LOC = LANG === 'en' ? 'en-GB' : 'vi-VN';
const EN = {
  'Đăng ký thành công': 'Registration successful',
  'Đăng ký tài khoản': 'Create an account',
  'Đăng ký': 'Sign up',
  'ĐĂNG KÝ': 'SIGN UP',
  'ĐĂNG NHẬP': 'LOG IN',
  'Đăng Nhập': 'Log in',
  'Đăng xuất': 'Log out',
  'Quay lại đăng nhập': 'Back to log in',
  'Họ tên': 'Full name',
  'Số điện thoại phải gồm 10 chữ số': 'Phone number must have 10 digits',
  'Số điện thoại': 'Phone number',
  'Ngày sinh không hợp lệ': 'Invalid date of birth',
  'Ngày sinh': 'Date of birth',
  'Giới tính': 'Gender',
  'Mật khẩu tối thiểu 6 ký tự': 'Password needs at least 6 characters',
  'Mật khẩu hiện tại không đúng': 'Current password is incorrect',
  'Mật khẩu hiện tại': 'Current password',
  'Mật khẩu mới': 'New password',
  'Mật khẩu': 'Password',
  'Đổi mật khẩu thành công': 'Password changed',
  'Đổi mật khẩu': 'Change password',
  'Vui lòng nhập họ tên': 'Please enter your name',
  'Email không đúng định dạng': 'Invalid email format',
  'Email đã được sử dụng': 'Email is already in use',
  'Vui lòng nhập mật khẩu': 'Please enter your password',
  'Thông tin đăng nhập không chính xác': 'Incorrect login details',
  'Sắp xếp lịch trình,': 'Organize your schedule,',
  'làm chủ thời gian': 'master your time',
  'Nhắc nhở đúng lúc': 'Timely reminders',
  'Đồng bộ mọi thiết bị': 'Sync your devices',
  'Phân loại và lặp lại': 'Categories and repeats',
  'Không lặp lại': 'Does not repeat',
  'Hằng ngày': 'Daily',
  'Hằng tuần': 'Weekly',
  'Hằng tháng': 'Monthly',
  'Không phân loại': 'Uncategorized',
  'Đúng giờ': 'On time',
  '1 ngày': '1 day',
  '1 giờ': '1 hour',
  ' phút': ' min',
  'Hoàn thành': 'Complete',
  'Đã hoàn thành': 'Completed',
  'Chưa hoàn thành': 'Not completed',
  Sửa: 'Edit',
  'Xóa lịch trình này?': 'Delete this schedule?',
  'Xóa nhắc nhở này?': 'Delete this reminder?',
  'Xóa thành công': 'Deleted',
  Xóa: 'Delete',
  'Đồng ý': 'OK',
  Hủy: 'Cancel',
  'Cập nhật trạng thái thành công': 'Status updated',
  'Lỗi: không cập nhật được trạng thái': 'Error: status not updated',
  'Địa điểm': 'Location',
  'Phân loại': 'Category',
  'Lặp lại': 'Repeat',
  'Ghi chú': 'Notes',
  Đóng: 'Close',
  'Lịch ngày': 'Schedule for',
  'Tạo lịch trình thành công': 'Schedule created',
  'Tạo lịch trình': 'New schedule',
  Tạo: 'New',
  'lịch trình': 'schedule',
  'Tiêu đề': 'Title',
  'Ngày kết thúc lặp (không bắt buộc)': 'Repeat end date (optional)',
  'Ngày kết thúc phải từ ngày bắt đầu trở đi': 'End date must not precede start date',
  Ngày: 'Date',
  'Giờ bắt đầu': 'Start time',
  'Giờ kết thúc phải sau giờ bắt đầu': 'End time must be after start time',
  'Giờ kết thúc': 'End time',
  'Nhắc nhở trước': 'Remind before',
  'Đánh dấu quan trọng': 'Mark as important',
  'Lưu lịch trình': 'Save schedule',
  'Lưu ý': 'Note',
  'Trường tiêu đề, ngày, giờ là bắt buộc.': 'Title, date and time are required.',
  'Xem trước': 'Preview',
  'Chưa có tiêu đề': 'No title yet',
  'Vui lòng nhập tiêu đề': 'Please enter a title',
  'Vui lòng chọn ngày': 'Please pick a date',
  'Chọn giờ bắt đầu': 'Pick a start time',
  'Cập nhật thành công': 'Updated',
  'Không có lịch trình phù hợp': 'No matching schedules',
  'Chưa có lịch trình': 'No schedules yet',
  'Tổng lịch trình': 'All schedules',
  'Sắp tới': 'Upcoming',
  'Quan trọng': 'Important',
  'Chào mừng bạn đến với': 'Welcome to',
  'Quản lý thời gian thông minh, cuộc sống hiệu quả hơn!': 'Manage time smartly, live better!',
  'Bắt đầu ngay': 'Get started',
  'Lịch trình sắp tới': 'Upcoming schedules',
  'Xem tất cả': 'View all',
  'Hãy lên kế hoạch ngay hôm nay!': 'Plan today!',
  'Một kế hoạch tốt sẽ giúp bạn đạt được nhiều mục tiêu hơn.':
    'A good plan helps you reach more goals.',
  'Thống kê nhanh': 'Quick stats',
  T2: 'Mon',
  T3: 'Tue',
  T4: 'Wed',
  T5: 'Thu',
  T6: 'Fri',
  T7: 'Sat',
  CN: 'Sun',
  'Kết quả tìm kiếm': 'Search results',
  'Lịch trình của tôi': 'My schedules',
  Tuần: 'Week',
  Tháng: 'Month',
  'Chọn tháng': 'Choose month',
  'Tất cả': 'All',
  'Nhắc nhở': 'Reminders',
  'Đã gửi': 'Sent',
  'Không có nhắc nhở': 'No reminders',
  'Nhắc trước': 'Remind before',
  'Tổng quan nhắc nhở': 'Reminder overview',
  'Đang bật': 'On',
  'Đang tắt': 'Off',
  'Đã lưu nhắc nhở': 'Reminder saved',
  'Đã lưu': 'Saved',
  'Âm thanh thông báo': 'Notification sound',
  'Cài đặt': 'Settings',
  'Thông tin tài khoản': 'Account',
  'Lưu thay đổi': 'Save changes',
  'Thông báo': 'Notifications',
  'Bật nhắc nhở lịch trình': 'Enable reminders',
  'Thời gian nhắc mặc định': 'Default reminder time',
  'Đồng bộ dữ liệu': 'Data sync',
  'Tự động đồng bộ': 'Auto sync',
  'Thư mục đồng bộ': 'Sync folder',
  'Chưa chọn': 'Not selected',
  'Lần đồng bộ gần nhất': 'Last synced',
  'Chưa đồng bộ': 'never',
  'Chọn thư mục đồng bộ': 'Choose a sync folder',
  'Vui lòng chọn thư mục đồng bộ': 'Please choose a sync folder',
  'Chọn thư mục': 'Choose folder',
  'Đồng bộ ngay': 'Sync now',
  'Đồng bộ thành công': 'Sync complete',
  'Đồng bộ thất bại, vui lòng kiểm tra thư mục': 'Sync failed, please check the folder',
  'Chọn cùng một thư mục OneDrive hoặc Google Drive trên các máy, đăng nhập cùng email.':
    'Use the same OneDrive or Google Drive folder on each computer and the same email.',
  'Ngôn ngữ': 'Language',
  'Vui lòng nhập nội dung tìm kiếm': 'Please enter a search term',
  'Trang chủ': 'Home',
  'Lịch trình': 'Schedules',
  'Tìm kiếm lịch trình...': 'Search schedules...',
  Tìm: 'Search',
  'Đã biết': 'Got it',
  'PSM nhắc nhở': 'PSM reminder',
  ' lúc ': ' at ',
  Nam: 'Male',
  Nữ: 'Female',
  Khác: 'Other',
  'Học tập': 'Study',
  'Công việc': 'Work',
  'Cá nhân': 'Personal',
  Không: 'None',
};
const T = (s) => (LANG === 'en' ? (EN[s] ?? s) : s);
Object.assign(EN, {
  'Số điện thoại đã được sử dụng': 'Phone number is already in use',
  'Email hoặc số điện thoại': 'Email or phone number',
  'Nhập đúng email hoặc số điện thoại': 'Enter a valid email or phone number',
  'Nội dung': 'Content',
  'Vui lòng nhập nội dung': 'Please enter the content',
  ngày: 'day(s)',
  giờ: 'hour(s)',
  phút: 'minute(s)',
  'Tắt nhắc nhở': 'Reminder off',
  'Tùy chỉnh': 'Custom',
  'Số lượng': 'Amount',
  'Đơn vị': 'Unit',
  'Chọn đơn vị': 'Choose unit',
  'Vui lòng nhập số lượng': 'Please enter an amount',
  'Số lượng không hợp lệ': 'Invalid amount',
  'Vui lòng chọn đơn vị': 'Please choose a unit',
  'Chọn lịch trình': 'Choose a schedule',
  'Vui lòng chọn lịch trình cần thiết lập': 'Please choose a schedule',
  Lưu: 'Save',
  'Đánh dấu hoàn thành': 'Mark complete',
  'Công việc đã hoàn thành': 'Already completed',
  'Đang đồng bộ...': 'Syncing...',
  'Không thể đồng bộ, hãy kiểm tra kết nối mạng': 'Cannot sync, check your network',
  'Thử lại': 'Retry',
});
document.documentElement.lang = LANG;
if (LANG === 'en') document.title = 'PSM - Schedule manager';
const $ = (s) => document.querySelector(s),
  K = 'psm';
let db = JSON.parse(localStorage.getItem(K) || '{"users":[],"items":[],"me":null}');
let page = sessionStorage.getItem('pg') || 'home';
sessionStorage.removeItem('pg');
let view = 'day',
  cat = '',
  st = '',
  pg = 1,
  tab = 'next',
  kw = null,
  anchor;
const save = () => localStorage.setItem(K, JSON.stringify(db));
const esc = (s) =>
  String(s ?? '').replace(
    /[&<>"]/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c],
  );
const iso = (d) =>
  d.getFullYear() +
  '-' +
  String(d.getMonth() + 1).padStart(2, '0') +
  '-' +
  String(d.getDate()).padStart(2, '0');
const vn = (s) => s.split('-').reverse().join('/'),
  today = () => iso(new Date());
anchor = today();
const me = () => db.users.find((u) => u.id === db.me),
  mine = () => db.items.filter((i) => i.uid === db.me);
const CATS = ['Học tập', 'Công việc', 'Cá nhân'],
  REP = {
    none: T('Không lặp lại'),
    day: T('Hằng ngày'),
    week: T('Hằng tuần'),
    month: T('Hằng tháng'),
  },
  REM = [0, 5, 10, 15, 30, 60, 1440];
const opt = (list, v) =>
  list
    .map(
      ([k, t]) => `<option value="${k}" ${String(k) === String(v) ? 'selected' : ''}>${t}</option>`,
    )
    .join('');
const catOpt = (v) => opt([...CATS.map((c) => [c, T(c)]), ['', T('Không phân loại')]], v);
const remTxt = (m) =>
  m === 0
    ? T('Đúng giờ')
    : m % 1440 === 0
      ? m / 1440 + ' ' + T('ngày')
      : m % 60 === 0
        ? m / 60 + ' ' + T('giờ')
        : m + T(' phút');
const remOpt = (v) =>
  opt(
    REM.map((m) => [m, remTxt(m)]),
    v,
  );
let tt;
function toast(m) {
  const t = $('#toast');
  t.textContent = m;
  t.style.display = 'block';
  clearTimeout(tt);
  tt = setTimeout(() => (t.style.display = 'none'), 4000);
}
async function hash(s) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
}
Object.assign(EN, {
  trước: 'before',
  'Nhập mật khẩu': 'Enter password',
  'Điền thông tin bên dưới để bắt đầu sử dụng PSM.':
    'Fill in the details below to start using PSM.',
  'Tạo tài khoản để quản lý công việc, học tập và hoạt động cá nhân trên mọi thiết bị.':
    'Create an account to manage work, study and personal activities on every device.',
  'Nhận thông báo trước mỗi sự kiện.': 'Get notified before each event.',
  'Dữ liệu luôn cập nhật qua tài khoản cá nhân.': 'Keep your data up to date with your account.',
  'Học tập, công việc, cá nhân; lặp theo ngày/tuần/tháng.':
    'Study, work, personal; repeat daily, weekly or monthly.',
  hoặc: 'or',
  'Chưa có tài khoản?': 'No account yet?',
  'Đã có tài khoản?': 'Already have an account?',
  'Trạng thái': 'Status',
  'Thao tác': 'Actions',
  'Hiển thị': 'Showing',
  'Thêm nhắc nhở': 'Add reminder',
  'Nhập tiêu đề lịch trình (ví dụ: Họp nhóm dự án)': 'Schedule title (e.g. Project meeting)',
  'Nhập địa điểm (không bắt buộc)': 'Location (optional)',
  'Nhập ghi chú cho lịch trình...': 'Notes for this schedule...',
  'Tạo lịch trình mới': 'Create new schedule',
  'Sửa lịch trình': 'Edit schedule',
  'Lịch trình lặp lại sẽ tự tạo theo ngày, tuần hoặc tháng.':
    'Repeating schedules recur daily, weekly or monthly.',
  'Nhắc nhở được gửi trước giờ bắt đầu theo thời gian đã chọn.':
    'Reminders arrive before the start time you choose.',
  'Tài khoản PSM': 'PSM account',
  'Nhận thông báo trước khi sự kiện diễn ra': 'Get notified before events',
  'Phát âm thanh khi có nhắc nhở': 'Play a sound for reminders',
  'Đồng bộ lịch trình giữa các thiết bị': 'Sync schedules between devices',
});
const P = {
  home: 'M3 11l9-8 9 8v10h-6v-6H9v6H3z',
  list: 'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4',
  form: 'M4 4h16v16H4zM12 8v8M8 12h8',
  rem: 'M6 17V11a6 6 0 0112 0v6l2 2H4zM10 22h4',
  set: 'M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2',
  out: 'M10 4H4v16h6M9 12h11M16 8l4 4-4 4',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  tel: 'M7 3h10v18H7zM11 18h2',
  lock: 'M5 11h14v10H5zM8 11V8a4 4 0 018 0v3',
  user: 'M12 4a4 4 0 100 8 4 4 0 000-8zM4 21c1-8 15-8 16 0',
  eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6z',
  sync: 'M20 8a8 8 0 00-15 1M4 16a8 8 0 0015-1M5 4v5h5M19 20v-5h-5',
  find: 'M10 4a6 6 0 100 12 6 6 0 000-12zM15 15l6 6',
  edit: 'M4 20l1-4L16 5l3 3L8 19z',
  bin: 'M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14',
  clock: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l4 2',
  globe: 'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c-5 5-5 13 0 18M12 3c5 5 5 13 0 18',
};
const ic = (n, z = 18) =>
  `<svg width="${z}" height="${z}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="${P[n]}"/></svg>`;

const field = (n, t, type = 'text', v = '', ph = '', i = '', req = 1) =>
  `<label>${t}${req ? ' <em>*</em>' : ''}<span class="f">${i ? ic(i) : ''}<input name="${n}" type="${type}" value="${esc(v)}" placeholder="${ph}"></span><small></small></label>`;
const pass = (n, t) =>
  `<label>${t} <em>*</em><span class="f">${ic('lock')}<input name="${n}" type="password" placeholder="${T('Nhập mật khẩu')}"><button type="button" class="eye" onclick="const i=this.previousElementSibling;i.type=i.type==='text'?'password':'text'">${ic('eye')}</button></span><small></small></label>`;
const two = (n) => String(n).padStart(2, '0');
const time24 = (n, t, v) => {
  const [h, m] = v.split(':'),
    list = (max, cur) =>
      Array.from(
        { length: max },
        (_, k) => `<option ${two(k) === cur ? 'selected' : ''}>${two(k)}</option>`,
      ).join('');
  return `<label>${t} <em>*</em><span class="time"><select onchange="setTime(this)">${list(24, h)}</select><b>:</b><select onchange="setTime(this)">${list(60, m)}</select><input type="hidden" name="${n}" value="${v}"></span><small></small></label>`;
};
function setTime(s) {
  const b = s.parentElement,
    [h, m] = b.querySelectorAll('select'),
    i = b.querySelector('input');
  i.value = h.value + ':' + m.value;
  i.form.oninput?.();
}
function err(f, n, m) {
  const i = f.elements[n];
  i.classList.add('bad');
  i.closest('label').querySelector('small').textContent = m;
}
function read(f) {
  f.querySelectorAll('.bad').forEach((e) => e.classList.remove('bad'));
  f.querySelectorAll('small').forEach((e) => (e.textContent = ''));
  return Object.fromEntries(new FormData(f));
}
const mailOk = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s),
  telOk = (s) => /^\d{10}$/.test(s);
function checkInfo(f, d, id) {
  if (!d.name.trim()) err(f, 'name', T('Vui lòng nhập họ tên'));
  if (!mailOk(d.email)) err(f, 'email', T('Email không đúng định dạng'));
  else if (db.users.some((u) => u.id !== id && u.email === d.email.toLowerCase()))
    err(f, 'email', T('Email đã được sử dụng'));
  if (!telOk(d.phone)) err(f, 'phone', T('Số điện thoại phải gồm 10 chữ số'));
  else if (db.users.some((u) => u.id !== id && u.phone === d.phone))
    err(f, 'phone', T('Số điện thoại đã được sử dụng'));
}
function auth(reg) {
  const feat = (i, a, b) =>
    `
      <div class="feat"><i>${ic(i, 22)}</i>
      <div><b>${T(a)}</b><br><span>${T(b)}</span>
      </div>
      </div>`;
  $('#app').innerHTML =
    `
      <div class="split">
      <section>
      <div class="brand"><img src="logo.jpg">
      <div>
      <h1>PSM</h1><b>Personal Schedule Management</b>
      </div>
      </div>
      <h2>${T('Sắp xếp lịch trình,')}<br>${T('làm chủ thời gian')}
      </h2>
      <p>${T('Tạo tài khoản để quản lý công việc, học tập và hoạt động cá nhân trên mọi thiết bị.')}
      </p>${feat('rem', 'Nhắc nhở đúng lúc', 'Nhận thông báo trước mỗi sự kiện.')}${feat('sync', 'Đồng bộ mọi thiết bị', 'Dữ liệu luôn cập nhật qua tài khoản cá nhân.')}${feat('list', 'Phân loại và lặp lại', 'Học tập, công việc, cá nhân; lặp theo ngày/tuần/tháng.')}
      </section>
 <form class="auth" novalidate>
   <div class="lang">${langSel()}
   </div>
   <h2>${reg ? T('ĐĂNG KÝ') : T('ĐĂNG NHẬP')}
   </h2>
   <p class="mut">${T('Điền thông tin bên dưới để bắt đầu sử dụng PSM.')}
   </p>
 ${reg ? field('name', T('Họ tên'), 'text', '', 'Nguyễn Văn A', 'user') : ''}
   <div class="two">${field('email', 'Email', 'email', '', 'example@email.com', 'mail')}${field('phone', T('Số điện thoại'), 'text', '', '09xx xxx xxx', 'tel')}
   </div>
 ${reg ? `
   <div class="two">${field('dob', T('Ngày sinh'), 'date')}
   <div>${T('Giới tính')} <em>*</em>
   <div class="seg">${['Nam', 'Nữ', 'Khác'].map((g, k) => `<label><input type="radio" name="sex" value="${g}" ${k ? '' : 'checked'}><span>${T(g)}</span></label>`).join('')}
   </div>
   </div>
   </div>` : ''}${pass('pw', T('Mật khẩu'))}
 <button class="big">${reg ? T('Đăng ký') : T('Đăng Nhập')}</button>
   <div class="or">${T('hoặc')}
   </div>
   <p class="mut" style="text-align:center">${reg ? T('Đã có tài khoản?') : T('Chưa có tài khoản?')} <a id="sw">${reg ? T('Đăng Nhập') : T('Đăng ký')}</a>
   </p>
   </form>
   </div>`;
  if (!reg) {
    const w = $('form .two');
    w.className = '';
    w.innerHTML = field('id', T('Email hoặc số điện thoại'), 'text', '', '', 'user');
  }
  $('#sw').onclick = () => auth(!reg);
  $('form').onsubmit = async (e) => {
    e.preventDefault();
    const f = e.target,
      d = read(f);
    if (reg) {
      checkInfo(f, d);
      if (!d.dob || d.dob > today()) err(f, 'dob', T('Ngày sinh không hợp lệ'));
      if (d.pw.length < 6) err(f, 'pw', T('Mật khẩu tối thiểu 6 ký tự'));
    } else {
      if (!mailOk(d.id) && !telOk(d.id.trim()))
        err(f, 'id', T('Nhập đúng email hoặc số điện thoại'));
      if (!d.pw) err(f, 'pw', T('Vui lòng nhập mật khẩu'));
    }
    if (f.querySelector('.bad')) return;
    const h = await hash(d.pw),
      email = (d.email || '').toLowerCase();
    if (reg) {
      db.users.push({
        id: Date.now(),
        name: d.name.trim(),
        email,
        phone: d.phone,
        dob: d.dob,
        sex: d.sex,
        pw: h,
        notify: true,
        rem: 15,
      });
      save();
      auth(false);
      toast(T('Đăng ký thành công'));
    } else {
      const u = db.users.find(
        (u) => (u.email === d.id.trim().toLowerCase() || u.phone === d.id.trim()) && u.pw === h,
      );
      if (!u) return toast(T('Thông tin đăng nhập không chính xác'));
      db.me = u.id;
      page = 'home';
      save();
      render();
    }
  };
}
function occurs(i, d) {
  if (d < i.date || (i.rep !== 'none' && i.until && d > i.until)) return false;
  if (d === i.date) return true;
  const a = new Date(i.date + 'T00:00'),
    b = new Date(d + 'T00:00');
  return (
    i.rep === 'day' ||
    (i.rep === 'week' && a.getDay() === b.getDay()) ||
    (i.rep === 'month' && a.getDate() === b.getDate())
  );
}
function range(from, to) {
  const out = [];
  for (let d = new Date(from + 'T00:00'); iso(d) <= to; d.setDate(d.getDate() + 1)) {
    const s = iso(d);
    mine().forEach((i) => occurs(i, s) && out.push({ ...i, on: s, isDone: i.done.includes(s) }));
  }
  return out.sort((a, b) => (a.on + a.start).localeCompare(b.on + b.start));
}
const plus = (n) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return iso(d);
};
const upcoming = () =>
  range(today(), plus(60)).filter((o) => !o.isDone && new Date(o.on + 'T' + o.start) > new Date());
const color = (c) =>
  ({ 'Học tập': '#a24bd6', 'Công việc': '#4b35d1', 'Cá nhân': '#8b6a4a' })[c] || '#888';
const dot = (c) => `<i class="dot" style="background:${color(c)}"></i>`,
  tag = (c) => (c ? `<span class="tag t${CATS.indexOf(c)}">${T(c)}</span>` : '');
const wd = (d) => T(['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'][new Date(d + 'T00:00').getDay()]);
const row = (o, act = true) =>
  `
    <div class="item ${o.isDone ? 'done' : ''}">${act ? `<input type="checkbox" title="${T('Hoàn thành')}" ${o.isDone ? 'checked disabled' : ''} onchange="mark(${o.id},'${o.on}')">` : ''}<span class="date">${act ? '' : wd(o.on) + '<br>'}${vn(o.on).slice(0, 5)}</span>${dot(o.cat)}
    <div class="grow" onclick="detail(${o.id},'${o.on}')"><b>${esc(o.title)}</b><small>${ic('clock', 13)} ${o.start} - ${o.end}${act ? ' • ' + T(o.isDone ? 'Đã hoàn thành' : 'Chưa hoàn thành') : ''}</small>
    </div>${act ? `${o.rep !== 'none' ? ic('sync') : ''} ${o.remOn ? ic('rem') : ''}` : ''}${tag(o.cat)}${act ? `<span class="star">${o.star ? '★' : '☆'}</span><button class="icon" title="${T('Sửa')}" onclick="edit(${o.id})">${ic('edit')}</button><button class="icon" title="${T('Xóa')}" onclick="del(${o.id})">${ic('bin')}</button>` : ''}
    </div>`;
function ask(m, yes) {
  const d = $('#dlg');
  d.innerHTML = `
    <p>${m}
    </p>
    <div class="row"><button id="y">${T('Đồng ý')}</button><button class="sub" id="n">${T('Hủy')}</button>
    </div>`;
  d.showModal();
  $('#y').onclick = () => {
    d.close();
    yes();
  };
  $('#n').onclick = () => d.close();
}
const get = (id) => mine().find((i) => i.id === id);

function del(id) {
  ask(T('Xóa lịch trình này?'), () => {
    db.items = db.items.filter((i) => i.id !== id);
    (db.del ||= {})[id] = Date.now();
    save();
    render();
    toast(T('Xóa thành công'));
  });
}

function edit(id) {
  prev = page;
  page = 'form';
  render(get(id));
}
let prev = 'list';
function go(p) {
  stopSound();
  if (page !== 'form') prev = page;
  page = p;
  kw = null;
  pg = 1;
  render();
}
function formPage(x) {
  const i = x || {
    title: '',
    date: '',
    start: '08:00',
    end: '10:00',
    place: '',
    cat: '',
    rep: 'none',
    rem: me().rem,
    star: false,
    note: '',
  };
  $('main').innerHTML =
    `
      <div class="cols">
      <form class="box" novalidate>
      <h2>${ic('form', 24)} ${x ? T('Sửa lịch trình') : T('Tạo lịch trình mới')}
      </h2>${field('title', T('Tiêu đề'), 'text', i.title, T('Nhập tiêu đề lịch trình (ví dụ: Họp nhóm dự án)'))}<label>${T('Nội dung')} <em>*</em><textarea name="content">${esc(i.content)}</textarea><small></small></label>
      <div class="three">${field('date', T('Ngày'), 'date', i.date)}${time24('start', T('Giờ bắt đầu'), i.start)}${time24('end', T('Giờ kết thúc'), i.end)}
      </div>${field('place', T('Địa điểm'), 'text', i.place, T('Nhập địa điểm (không bắt buộc)'), '', 0)}
 <div>${T('Phân loại')}
   </div>
   <div class="row">${CATS.map((c) => `<label class="chip"><input type="radio" name="cat" value="${c}" ${i.cat === c ? 'checked' : ''}> ${T(c)}</label>`).join('')}<label class="chip"><input type="radio" name="cat" value="" ${i.cat ? '' : 'checked'}> ${T('Không phân loại')}</label>
   </div>
   <div class="two"><label>${T('Lặp lại')}<select name="rep">${opt(Object.entries(REP), i.rep)}</select></label>
   <div>${remFields(i.rem, i.remOn !== false && !i.noRem)}
   </div>
   </div>${field('until', T('Ngày kết thúc lặp (không bắt buộc)'), 'date', i.until, '', '', 0)}
 <label class="row"><input type="checkbox" class="sw" name="star" ${i.star ? 'checked' : ''}> ${T('Đánh dấu quan trọng')}</label><label>${T('Ghi chú')}<textarea name="note" placeholder="${T('Nhập ghi chú cho lịch trình...')}">${esc(i.note)}</textarea></label>
   <div class="end"><button type="button" class="sub" onclick="go(prev)">${T('Hủy')}</button><button>✓ ${T('Lưu lịch trình')}</button>
   </div>
   </form>
 <div>
   <div class="box">
   <h3>${T('Xem trước')}
   </h3>
   <div id="pv" class="pv">
   </div>
   </div>
   <div class="box mut">
   <h3>${T('Lưu ý')}
   </h3>
   <p>• ${T('Trường tiêu đề, ngày, giờ là bắt buộc.')}
   <p>• ${T('Giờ kết thúc phải sau giờ bắt đầu')}.<p>• ${T('Lịch trình lặp lại sẽ tự tạo theo ngày, tuần hoặc tháng.')}
   <p>• ${T('Nhắc nhở được gửi trước giờ bắt đầu theo thời gian đã chọn.')}
   </div>
   </div>
   </div>`;

  const f = $('main form'),
    pv = () => {
      const d = Object.fromEntries(new FormData(f));
      $('#pv').innerHTML =
        `${dot(d.cat)}
          <h3>${esc(d.title) || T('Chưa có tiêu đề')}
          </h3><span></span>
          <div>${d.start} - ${d.end}
          </div><span></span>
          <div>${tag(d.cat)}
          </div>`;
    };
  f.oninput = pv;
  pv();
  f.onsubmit = (e) => {
    e.preventDefault();
    const d = read(f);
    if (!d.title.trim()) err(f, 'title', T('Vui lòng nhập tiêu đề'));
    if (!d.date) err(f, 'date', T('Vui lòng chọn ngày'));
    if (!d.start) err(f, 'start', T('Chọn giờ bắt đầu'));
    if (!d.end || d.end <= d.start) err(f, 'end', T('Giờ kết thúc phải sau giờ bắt đầu'));
    if (d.rep !== 'none' && d.until && d.until < d.date)
      err(f, 'until', T('Ngày kết thúc phải từ ngày bắt đầu trở đi'));
    if (!d.content.trim()) err(f, 'content', T('Vui lòng nhập nội dung'));
    const R = readRem(f, d, i.rem);
    const bad = f.querySelector('.bad');
    if (bad) {
      bad.scrollIntoView({ block: 'center' });
      toast(bad.closest('label').querySelector('small').textContent);
      return;
    }
    const { rem, num, unit, ...rest } = d,
      n = {
        ...rest,
        title: d.title.trim(),
        content: d.content.trim(),
        cat: d.cat || '',
        star: !!d.star,
        ...R,
      };
    if (x) {
      let cur = get(x.id);
      if (!cur) {
        cur = { ...x };
        db.items.push(cur);
        delete db.del?.[x.id];
      }
      Object.assign(cur, n, {
        sent: [],
        mod: Math.max(Date.now(), (cur.mod || 0) + 1),
        noRem: false,
      });
    } else db.items.push({ ...n, id: Date.now(), uid: db.me, done: [], sent: [], mod: Date.now() });
    save();
    anchor = d.date;
    go('list');
    toast(x ? T('Cập nhật thành công') : T('Tạo lịch trình thành công'));
  };
}
function day(s) {
  const d = $('#dlg');
  d.innerHTML = `
    <h3>${T('Lịch ngày')} ${vn(s)}
    </h3>
    <div style="min-width:420px">${
    range(s, s)
      .map((o) => row(o, false))
      .join('') || T('Chưa có lịch trình')
  }
    </div>
    <p><button onclick="$('#dlg').close()">${T('Đóng')}</button>
    </p>`;
  d.showModal();
}
let cm = 0;
function homePage() {
  const all = mine(),
    up = upcoming(),
    t = new Date(),
    n = new Date(t.getFullYear(), t.getMonth() + cm, 1),
    y = n.getFullYear(),
    m = n.getMonth();
  const a = new Date(y, m, 1 - ((n.getDay() + 6) % 7)),
    days = [...Array(42)].map((_, k) => new Date(a.getFullYear(), a.getMonth(), a.getDate() + k)),
    has = new Set(range(iso(days[0]), iso(days[41])).map((o) => o.on));
  const cal =
    ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((d) => `<b>${T(d)}</b>`).join('') +
    days
      .map((d) => {
        const s = iso(d);
        return `
          <div onclick="day('${s}')" class="${d.getMonth() !== m ? 'out' : ''} ${s === today() ? 'today' : has.has(s) ? 'has' : ''}">${d.getDate()}
          </div>`;
      })
      .join('');
  const cards = [
    ['📅', 'Tổng lịch trình', all.length],
    ['✅', 'Đã hoàn thành', all.filter((i) => i.done.length).length],
    ['🕒', 'Sắp tới', new Set(up.map((o) => o.id)).size],
    ['⭐', 'Quan trọng', all.filter((i) => i.star).length],
  ];
  const art = `<svg class="art" viewBox="0 0 220 160"><rect x="20" y="25" width="140" height="115" rx="14" fill="#fff" stroke="#7b63ea" stroke-width="6"/><path d="M20 55h140M50 12v26M90 12v26M130 12v26" stroke="#7b63ea" stroke-width="8"/><path d="M45 85l8 8 14-16M85 110l8 8 14-16" fill="none" stroke="#4b35d1" stroke-width="5"/><circle cx="165" cy="110" r="42" fill="#fff" stroke="#8466f5" stroke-width="10"/><path d="M165 85v25h20" fill="none" stroke="#2b1e8f" stroke-width="6"/></svg>`;
  $('main').innerHTML =
    `
      <div class="cols">
      <div>
      <div class="hero">${art}
      <h2>${T('Chào mừng bạn đến với')}<br><big>PSM!</big>
      </h2>
      <p>${T('Quản lý thời gian thông minh, cuộc sống hiệu quả hơn!')}
      </p><button onclick="go('form')">▶ ${T('Bắt đầu ngay')}</button>
      </div>
      <div class="box">
      <h3>${ic('list')} ${T('Lịch trình sắp tới')} <a onclick="view='month';anchor=today();go('list')">${T('Xem tất cả')} →</a>
      </h3>${
      up
        .slice(0, 3)
        .map((o) => row(o, false))
        .join('') || T('Chưa có lịch trình')
    }
      </div>
      <div class="hero">🏆 <b>${T('Hãy lên kế hoạch ngay hôm nay!')}</b><br>${T('Một kế hoạch tốt sẽ giúp bạn đạt được nhiều mục tiêu hơn.')}
      </div>
      </div>
 <div>
   <div class="box">
   <h3>${T('Thống kê nhanh')}
   </h3>
   <div class="stats">${cards.map(([i, l, v]) => `
   <div><span>${i}</span>
   <h2>${v}
   </h2>${T(l)}
   </div>`).join('')}
   </div>
   </div>
   <div class="box">
   <h3>${LANG === 'en' ? n.toLocaleString(LOC, { month: 'long', year: 'numeric' }) : 'Tháng ' + (m + 1) + ', ' + y}<span style="float:right"><button class="icon" onclick="cm--;render()">‹</button><button class="icon" onclick="cm++;render()">›</button></span>
   </h3>
   <div class="cal">${cal}
   </div>
   </div>
   </div>
   </div>`;
}
function listPage() {
  let list;
  if (kw !== null) {
    const k = kw.toLowerCase();
    list = mine()
      .filter((i) =>
        [i.title, i.content, i.place, i.note, i.cat, T(i.cat || '')]
          .join(' ')
          .toLowerCase()
          .includes(k),
      )
      .map((i) => ({ ...i, on: i.date, isDone: i.done.includes(i.date) }));
  } else {
    const a = new Date(anchor + 'T00:00');
    let f, t;
    if (view === 'day') {
      f = t = anchor;
    } else if (view === 'week') {
      a.setDate(a.getDate() - ((a.getDay() + 6) % 7));
      f = iso(a);
      a.setDate(a.getDate() + 6);
      t = iso(a);
    } else {
      f = iso(new Date(a.getFullYear(), a.getMonth(), 1));
      t = iso(new Date(a.getFullYear(), a.getMonth() + 1, 0));
    }
    list = range(f, t);
  }
  list = list.filter((o) => (!cat || o.cat === cat) && (!st || String(o.isDone) === st));
  const pages = Math.max(1, Math.ceil(list.length / 8));
  pg = Math.min(pg, pages);
  const shown = list.slice(pg * 8 - 8, pg * 8);
  $('main').innerHTML =
    `
      <div class="head">
      <h2>${ic('list', 26)} ${kw !== null ? T('Kết quả tìm kiếm') : T('Lịch trình của tôi')}
      </h2>
      <div class="pill">${[
      ['day', 'Ngày'],
      ['week', 'Tuần'],
      ['month', 'Tháng'],
    ]
      .map(
        ([k, l]) =>
          `<button class="${view === k ? 'on' : ''}" onclick="view='${k}';kw=null;pg=1;render()">${T(l)}</button>`,
      )
      .join('')}
        </div><button onclick="go('form')">＋ ${T('Tạo lịch trình')}</button>
        </div>
 <div class="row bar">${['', ...CATS].map((c) => `<button class="chip ${cat === c ? 'on' : ''}" onclick="cat='${c}';pg=1;render()">${T(c || 'Tất cả')}</button>`).join('')}<span class="grow"></span>${T('Trạng thái')}: <select onchange="st=this.value;pg=1;render()">${opt(
   [
     ['', T('Tất cả')],
     ['true', T('Đã hoàn thành')],
     ['false', T('Chưa hoàn thành')],
   ],
   st,
 )}</select><input type="${view !== 'month' ? 'date' : 'month'}" value="${view !== 'month' ? anchor : anchor.slice(0, 7)}" onchange="anchor=this.value?this.value+(this.type==='month'?'-01':''):today();kw=null;pg=1;render()">
   </div>
 <div class="box">
   <div class="th"><span>${T('Ngày')}</span><span class="grow">${T('Lịch trình')}</span><span>${T('Phân loại')} / ${T('Thao tác')}</span>
   </div>${shown.map((o) => row(o)).join('') || (kw !== null ? T('Không có lịch trình phù hợp') : T('Chưa có lịch trình'))}
   <div class="row foot"><span class="grow mut">${T('Hiển thị')} ${shown.length} / ${list.length} ${T('lịch trình')}</span>${Array.from({ length: pages }, (_, i) => `<button class="sub ${pg === i + 1 ? 'on' : ''}" onclick="pg=${i + 1};render()">${i + 1}</button>`).join('')}
   </div>
   </div>`;
}
const when = (o) => new Date(new Date(o.on + 'T' + o.start) - o.rem * 60000);
const before = (v) =>
  opt(
    REM.map((m) => [m, remTxt(m) + (m ? ' ' + T('trước') : '')]),
    v,
  );
function remPage() {
  const all = range(plus(-30), plus(30)).filter((o) => !o.noRem),
    next = all.filter((o) => when(o) > new Date()),
    sent = all.filter((o) => when(o) <= new Date()).reverse(),
    list = (tab === 'next' ? next : sent).slice(0, 30),
    on = mine().filter((i) => !i.noRem);
  $('main').innerHTML =
    `
      <div class="head">
      <h2>${ic('rem', 26)} ${T('Nhắc nhở')}
      </h2><button onclick="remDialog()">＋ ${T('Thêm nhắc nhở')}</button>
      </div>
      <div class="cols">
      <div class="box">
      <div class="tabs">${[
      ['next', 'Sắp tới', next],
      ['sent', 'Đã gửi', sent],
    ]
      .map(
        ([k, l, a]) =>
          `<button class="${tab === k ? 'on' : ''}" onclick="tab='${k}';render()">${T(l)} (${a.length})</button>`,
      )
      .join(
        '',
      )}
        </div>${list.map((o) => `
        <div class="item ${o.remOn ? '' : 'off'}"><span class="bell">${ic('rem', 22)}</span>
        <div class="grow">${dot(o.cat)} <b>${esc(o.title)}</b><small>${ic('clock', 13)} ${vn(o.on)} • ${o.start}</small>
        </div>${tag(o.cat)}<button class="sub" onclick="remDialog(${o.id})">${remTxt(o.rem)}</button><input type="checkbox" class="sw" ${o.remOn ? 'checked' : ''} onchange="setRem(${o.id},{remOn:this.checked})"><button class="icon" onclick="edit(${o.id})">${ic('edit')}</button><button class="icon" onclick="ask(T('Xóa nhắc nhở này?'),()=>setRem(${o.id},{remOn:false,noRem:true}))">${ic('bin')}</button>
        </div>`).join('') || T('Không có nhắc nhở')}
        </div>
 <div>
   <div class="box">
   <h3>${ic('rem')} ${T('Tổng quan nhắc nhở')}
   </h3>
   <div class="stats">
   <div>
   <h2>${on.filter((i) => i.remOn).length}
   </h2>${T('Đang bật')}
   </div>
   <div>
   <h2>${on.filter((i) => !i.remOn).length}
   </h2>${T('Đang tắt')}
   </div>
   </div>
   </div>
   </div>
   </div>`;
}
const sw = (k, t, d = '') =>
  `<label class="row"><span class="grow"><b>${t}</b><br><span class="mut">${d}</span></span><input type="checkbox" class="sw" ${me()[k] !== false ? 'checked' : ''} onchange="me().${k}=this.checked;save();toast(T('Đã lưu'))"></label>`;
function setRem(id, v) {
  Object.assign(get(id), v, { mod: Date.now() });
  save();
  render();
  toast(T('Đã lưu nhắc nhở'));
}
function setPage() {
  const u = me(),
    L = esc(u.name.trim().split(' ').pop()[0]);
  $('main').innerHTML =
    `
      <h2>${ic('set', 26)} ${T('Cài đặt')}
      </h2>
      <div class="cols even">
      <form id="a" class="box" novalidate>
      <h3>${ic('user')} ${T('Thông tin tài khoản')}
      </h3>
      <div class="row"><span class="ava xl">${L}</span>
      <div><b>${esc(u.name)}</b><br><span class="mut">${T('Tài khoản PSM')}</span>
      </div>
      </div>
      <div class="two">${field('name', T('Họ tên'), 'text', u.name)}${field('phone', T('Số điện thoại'), 'text', u.phone)}
      </div>${field('email', 'Email', 'email', u.email)}
      <div class="end"><button type="button" class="sub" onclick="pwDialog()">${ic('lock', 15)} ${T('Đổi mật khẩu')}</button><button>${T('Lưu thay đổi')}</button>
      </div>
      </form>
 <div>
   <div class="box">
   <h3>${ic('rem')} ${T('Thông báo')}
   </h3>${sw('notify', T('Bật nhắc nhở lịch trình'), T('Nhận thông báo trước khi sự kiện diễn ra'))}${sw('sound', T('Âm thanh thông báo'), T('Phát âm thanh khi có nhắc nhở'))}${ringBox()}<label>${T('Thời gian nhắc mặc định')}<select onchange="me().rem=+this.value;save();toast(T('Đã lưu'))">${before(u.rem)}</select></label>
   </div>
 <div class="box">
   <h3>${ic('sync')} ${T('Đồng bộ dữ liệu')}
   </h3>${sw('sync', T('Tự động đồng bộ'), T('Đồng bộ lịch trình giữa các thiết bị'))}
   <p class="mut">${T('Lần đồng bộ gần nhất')}: ${u.last ? new Date(u.last).toLocaleString(LOC) : T('Chưa đồng bộ')}<br>${T('Thư mục đồng bộ')}: ${esc(db.dir || T('Chưa chọn'))}
   </p><button class="sub" onclick="sync(true)">${T('Đồng bộ ngay')}</button> <button class="sub" onclick="pickDir()">${T('Chọn thư mục')}</button>
   </div>
   <div class="box">
   <h3>${ic('globe')} ${T('Ngôn ngữ')}
   </h3>${langSel()}
   </div>
   </div>
   </div>`;
  $('#a').onsubmit = (e) => {
    e.preventDefault();
    const f = e.target,
      d = read(f);
    checkInfo(f, d, u.id);
    if (f.querySelector('.bad')) return;
    Object.assign(u, { name: d.name.trim(), phone: d.phone, email: d.email.toLowerCase() });
    save();
    render();
    toast(T('Cập nhật thành công'));
  };
}
function pwDialog() {
  const u = me(),
    d = $('#dlg');
  d.innerHTML = `
    <form id="b" novalidate>
    <h3>${T('Đổi mật khẩu')}
    </h3>${pass('old', T('Mật khẩu hiện tại'))}${pass('pw', T('Mật khẩu mới'))}
    <div class="end"><button type="button" class="sub" onclick="$('#dlg').close()">${T('Hủy')}</button><button>${T('Đổi mật khẩu')}</button>
    </div>
    </form>`;
  d.showModal();
  $('#b').onsubmit = async (e) => {
    e.preventDefault();
    const f = e.target,
      v = read(f);
    if ((await hash(v.old)) !== u.pw) err(f, 'old', T('Mật khẩu hiện tại không đúng'));
    if (v.pw.length < 6) err(f, 'pw', T('Mật khẩu tối thiểu 6 ký tự'));
    if (f.querySelector('.bad')) return;
    u.pw = await hash(v.pw);
    save();
    d.close();
    toast(T('Đổi mật khẩu thành công'));
  };
}
function search(e) {
  e.preventDefault();
  const k = $('#q').value.trim();
  if (!k) return toast(T('Vui lòng nhập nội dung tìm kiếm'));
  page = 'list';
  kw = k;
  cat = st = '';
  pg = 1;
  render();
}
function render(x) {
  if (!me()) return auth(false);
  const L = esc(me().name.trim().split(' ').pop()[0]),
    c = upcoming().filter((o) => o.remOn && o.on === today()).length;
  $('#app').innerHTML =
    `
      <nav><img src="logo.jpg">
      <h2>PSM</h2>
      <p>Personal Schedule<br>Management</p>${[
      ['home', 'Trang chủ'],
      ['list', 'Lịch trình'],
      ['form', 'Tạo lịch trình'],
      ['rem', 'Nhắc nhở'],
      ['set', 'Cài đặt'],
    ]
      .map(
        ([k, l]) =>
          `<button class="${page === k ? 'on' : ''}" onclick="${k === 'list' ? "view='day';anchor=today();" : ''}go('${k}')">${ic(k, 22)}<span>${T(l)}</span></button>`,
      )
      .join(
        '',
      )}<button class="logout" onclick="db.me=null;page='home';save();render()">${ic('out', 22)}<span>${T('Đăng xuất')}</span></button>
        </nav>
 <header class="row">
   <form class="search" onsubmit="search(event)">${ic('find')}<input id="q" placeholder="${T('Tìm kiếm lịch trình...')}" value="${esc(kw || '')}"><button>${T('Tìm')}</button>
   </form><span class="grow"></span><button class="icon bellbtn" onclick="go('rem')">${ic('rem', 26)}${c ? `<sup>${c}</sup>` : ''}</button><span class="ava">${L}</span><b onclick="go('set')" style="cursor:pointer">${esc(me().name)}</b>
   </header>
   <main>
   </main>`;
  setTimeout(fillRings);
  ({ home: homePage, list: listPage, form: () => formPage(x), rem: remPage, set: setPage })[page]();
}
let snd;
Object.assign(EN, {
  'Nhạc chuông': 'Ringtone',
  'Tiếng bíp mặc định': 'Default beep',
  'Chọn file mp3': 'Choose mp3 file',
  'Nghe thử': 'Preview',
  Dừng: 'Stop',
  'Mặc định': 'Default',
  'File phải nhỏ hơn 3 MB': 'File must be under 3 MB',
  'Không đọc được file âm thanh': 'Cannot read the audio file',
  'Đã lưu nhạc chuông': 'Ringtone saved',
  'Âm thanh có sẵn...': 'Built-in sounds...',
  'Mở thư mục nhạc chuông': 'Open ringtone folder',
});
const ringFile = () => {
  try {
    return JSON.parse(localStorage.getItem('psm_sound'));
  } catch (e) {
    return null;
  }
};
const ringBox = () =>
  `
    <div class="ring"><b>${T('Nhạc chuông')}</b>
    <div class="mut">${esc(ringFile()?.name || T('Tiếng bíp mặc định'))}
    </div><select id="rings" onchange="pickRing(this.value,this.selectedOptions[0].text)"><option value="">${T('Âm thanh có sẵn...')}</option></select>
    <div class="ringbtns"><label class="pick">${T('Chọn file mp3')}<input type="file" accept=".mp3,audio/mpeg" hidden onchange="setRing(this.files[0])"></label><button type="button" class="sub" onclick="tryRing(this)">${T('Nghe thử')}</button><button type="button" class="sub" onclick="stopSound();localStorage.removeItem('psm_sound');render()">${T('Mặc định')}</button>
    </div><button type="button" class="sub openr" onclick="window.psm.openRings()">${T('Mở thư mục nhạc chuông')}</button>
    </div>`;
const stem = (n) => n.replace(/\.(mp3|wav|ogg)$/i, '');
async function fillRings() {
  const s = $('#rings');
  if (!s || !window.psm?.rings) return;
  const cur = ringFile()?.data;
  (await window.psm.rings()).forEach((n) => {
    const v = 'ringtones/' + encodeURIComponent(n);
    s.add(new Option(stem(n), v, false, v === cur));
  });
}
function pickRing(v, name) {
  stopSound();
  if (v) {
    localStorage.setItem('psm_sound', JSON.stringify({ name, data: v }));
  } else localStorage.removeItem('psm_sound');
  render();
  toast(T('Đã lưu nhạc chuông'));
}
function setRing(file) {
  if (!file) return;
  if (file.size > 3 * 1024 * 1024) return toast(T('File phải nhỏ hơn 3 MB'));
  const r = new FileReader();
  r.onload = () => {
    const t = new Audio(r.result);
    t.onerror = () => toast(T('Không đọc được file âm thanh'));
    t.onloadedmetadata = () => {
      try {
        localStorage.setItem('psm_sound', JSON.stringify({ name: file.name, data: r.result }));
        stopSound();
        render();
        toast(T('Đã lưu nhạc chuông'));
      } catch (e) {
        toast(T('File phải nhỏ hơn 3 MB'));
      }
    };
  };
  r.readAsDataURL(file);
}
function tryRing(b) {
  if (snd) {
    stopSound();
    b.textContent = T('Nghe thử');
  } else {
    beep();
    b.textContent = T('Dừng');
  }
}
function stopSound() {
  if (!snd) return;
  clearInterval(snd.t);
  snd.a.pause();
  snd.c?.close();
  snd = null;
}
function beep() {
  if (snd) return;
  const mp3 = ringFile(),
    me_ = (snd = { a: new Audio() });
  me_.a.loop = true;
  if (mp3) me_.a.src = mp3.data;
  (mp3 ? me_.a.play() : Promise.reject()).catch(() => {
    if (snd !== me_) return;
    me_.c = new AudioContext();
    const ring = () =>
      [0, 0.3, 0.6].forEach((x) => {
        const c = me_.c,
          o = c.createOscillator();
        o.frequency.value = 880;
        o.connect(c.destination);
        o.start(c.currentTime + x);
        o.stop(c.currentTime + x + 0.18);
      });
    ring();
    me_.t = setInterval(ring, 1500);
  });
}
function alarm(o) {
  const d = document.createElement('dialog');
  d.className = 'alarm';
  d.innerHTML = `
    <h2>🔔 ${T('Nhắc nhở')}
    </h2>
    <p><b>${esc(o.title)}</b><br>${vn(o.on)}, ${o.start} - ${o.end}
    </p><button>${T('Đã biết')}</button>`;
  document.body.append(d);
  d.querySelector('button').onclick = () => d.close();
  d.onclose = () => {
    d.remove();
    if (!document.querySelector('.alarm')) stopSound();
  };
  d.showModal();
  if (me().sound !== false) beep();
  try {
    new Notification(T('PSM nhắc nhở'), { body: o.title + T(' lúc ') + o.start, silent: true });
  } catch (e) {}
}

const langSel = () =>
  `<select onchange="db.lang=this.value;save();sessionStorage.setItem('pg',page);location.reload()">${opt(
    [
      ['vi', 'Tiếng Việt'],
      ['en', 'English'],
    ],
    LANG,
  )}</select>`;
async function pickDir() {
  const d = await window.psm.pick();
  if (!d) return;
  db.dir = d;
  save();
  await sync(true);
  render();
}
let busy = false;
async function doSync(manual) {
  const u = me();
  if (!u || busy) return;
  if (!db.dir) {
    if (manual) toast(T('Vui lòng chọn thư mục đồng bộ'));
    return;
  }
  busy = true;
  try {
    const all = JSON.parse((await window.psm.read(db.dir)) || '{}'),
      r = all[u.email] || { items: [], del: {} };
    const del = { ...r.del },
      map = new Map();
    for (const [k, v] of Object.entries(db.del || {})) del[k] = Math.max(v, del[k] || 0);
    const before = JSON.stringify(mine());
    for (const i of [...mine(), ...r.items]) {
      const o = map.get(i.id);
      if (!o || (i.mod || 0) > (o.mod || 0)) map.set(i.id, { ...i, uid: u.id });
    }
    const items = [...map.values()].filter((i) => !(del[i.id] >= (i.mod || 0)));
    db.items = [...db.items.filter((i) => i.uid !== u.id), ...items];
    db.del = del;
    all[u.email] = { items, del };
    await window.psm.write(db.dir, JSON.stringify(all));
    u.last = Date.now();
    save();
    if (manual) toast(T('Đồng bộ thành công'));
    if (
      (manual || before !== JSON.stringify(items)) &&
      page !== 'form' &&
      !document.querySelector('dialog[open]') &&
      !/INPUT|SELECT/.test(document.activeElement?.tagName)
    )
      render();
  } catch (e) {
    if (manual) toast(T('Đồng bộ thất bại, vui lòng kiểm tra thư mục'));
  } finally {
    busy = false;
  }
}
const auto = () => me() && me().sync !== false && sync();
setInterval(auto, 15000);
setInterval(check, 5000);
render();
auto();

/* ===== Bổ sung theo use case SRS ===== */
function remFields(m, on) {
  const sel = !on ? 'off' : REM.includes(m) ? String(m) : 'custom',
    u = m % 1440 === 0 ? 1440 : m % 60 === 0 ? 60 : 1,
    c = sel === 'custom';
  return `<label>${T('Nhắc nhở trước')}<select name="rem" onchange="this.form.querySelector('.cus').style.display=this.value==='custom'?'':'none'">${opt([['off', T('Tắt nhắc nhở')], ...REM.map((x) => [x, remTxt(x)]), ['custom', T('Tùy chỉnh')]], sel)}</select></label>
    <div class="cus" style="${c ? '' : 'display:none'}">
    <div class="two"><label>${T('Số lượng')}<input name="num" type="number" min="1" value="${c ? m / u : ''}"><small></small></label><label>${T('Đơn vị')}<select name="unit">${opt(
    [
      ['', T('Chọn đơn vị')],
      [1, T('phút')],
      [60, T('giờ')],
      [1440, T('ngày')],
    ],
    c ? u : '',
  )}</select><small></small></label>
    </div>
    </div>`;
}
function readRem(f, d, old) {
  if (d.rem === 'off') return { remOn: false, rem: old };
  if (d.rem !== 'custom') return { remOn: true, rem: +d.rem };
  const n = Number(d.num),
    m = n * Number(d.unit);
  if (!d.num) err(f, 'num', T('Vui lòng nhập số lượng'));
  else if (!Number.isInteger(n) || n < 1 || m > 525600) err(f, 'num', T('Số lượng không hợp lệ'));
  if (!d.unit) err(f, 'unit', T('Vui lòng chọn đơn vị'));
  return { remOn: true, rem: m };
}
function pop(html, done) {
  const d = $('#dlg');
  d.innerHTML = `
    <form novalidate>${html}
    <div class="end"><button type="button" class="sub" onclick="$('#dlg').close()">${T('Hủy')}</button><button>${T('Lưu')}</button>
    </div>
    </form>`;
  if (!d.open) d.showModal();
  const f = d.querySelector('form');
  f.onsubmit = (e) => {
    e.preventDefault();
    done(f, read(f));
  };
}
function change(id, v) {
  Object.assign(get(id), v, { mod: Date.now() });
  save();
  $('#dlg').close();
  render();
}
function remDialog(id) {
  const i = id && get(id);
  pop(
    `
      <h3>${T('Nhắc nhở')}
      </h3>${i ? `
      <p><b>${esc(i.title)}</b>
      </p>` : `<label>${T('Chọn lịch trình')}<select name="sid">${opt([['', T('Chọn lịch trình')], ...mine().map((x) => [x.id, esc(x.title) + ' - ' + vn(x.date)])], '')}</select><small></small></label>`}${remFields(i ? i.rem : me().rem, i ? i.remOn && !i.noRem : true)}`,
    (f, d) => {
      const k = id || Number(d.sid);
      if (!k) err(f, 'sid', T('Vui lòng chọn lịch trình cần thiết lập'));
      const R = readRem(f, d, i ? i.rem : me().rem);
      if (f.querySelector('.bad')) return;
      change(k, { ...R, noRem: false, sent: [] });
      toast(T('Đã lưu nhắc nhở') + ': ' + (R.remOn ? remTxt(R.rem) : T('Tắt nhắc nhở')));
    },
  );
}
function repDialog(id) {
  const i = get(id);
  pop(
    `
      <h3>${T('Lặp lại')}
      </h3><label>${T('Lặp lại')}<select name="rep">${opt(Object.entries(REP), i.rep)}</select></label>${field('date', T('Ngày'), 'date', i.date)}${time24('start', T('Giờ bắt đầu'), i.start)}${time24('end', T('Giờ kết thúc'), i.end)}${field('until', T('Ngày kết thúc lặp (không bắt buộc)'), 'date', i.until, '', '', 0)}`,
    (f, d) => {
      if (!d.date) err(f, 'date', T('Vui lòng chọn ngày'));
      if (d.end <= d.start) err(f, 'end', T('Giờ kết thúc phải sau giờ bắt đầu'));
      if (d.rep !== 'none' && d.until && d.until < d.date)
        err(f, 'until', T('Ngày kết thúc phải từ ngày bắt đầu trở đi'));
      if (f.querySelector('.bad')) return;
      anchor = d.date;
      view = 'day';
      page = 'list';
      kw = null;
      change(id, { ...d, sent: [] });
      toast(T('Cập nhật thành công'));
    },
  );
}
function catDialog(id) {
  const i = get(id);
  pop(
    `
      <h3>${T('Phân loại')}
      </h3>
      <div class="row">${['', ...CATS].map((c) => `<label class="chip"><input type="radio" name="cat" value="${c}" ${(i.cat || '') === c ? 'checked' : ''}> ${T(c || 'Không phân loại')}</label>`).join('')}
      </div>`,
    (f, d) => {
      change(id, { cat: d.cat });
      toast(T('Cập nhật thành công'));
    },
  );
}
function detail(id, on) {
  const i = get(id),
    d = $('#dlg'),
    done = i.done.includes(on),
    b = (t, js) => `<button class="sub" onclick="${js}">${T(t)}</button>`;
  d.innerHTML = `
    <h3>${esc(i.title)}
    </h3>
    <p>${vn(on)}, ${i.start} - ${i.end}<br>${T('Nội dung')}: ${esc(i.content)}<br>${T('Địa điểm')}: ${esc(i.place)}<br>${T('Phân loại')}: ${T(i.cat || 'Không phân loại')}<br>${T('Lặp lại')}: ${REP[i.rep]}<br>${T('Nhắc nhở')}: ${i.remOn && !i.noRem ? remTxt(i.rem) : T('Tắt nhắc nhở')}<br>${T('Ghi chú')}: ${esc(i.note)}<br>${T('Trạng thái')}: ${T(done ? 'Đã hoàn thành' : 'Chưa hoàn thành')}
    </p>
    <div class="row">${done ? '' : b('Đánh dấu hoàn thành', `$('#dlg').close();mark(${id},'${on}')`)}${b('Sửa', `$('#dlg').close();edit(${id})`)}${b('Xóa', `$('#dlg').close();del(${id})`)}${b('Nhắc nhở', `remDialog(${id})`)}${b('Lặp lại', `repDialog(${id})`)}${b('Phân loại', `catDialog(${id})`)}<button onclick="$('#dlg').close()">${T('Đóng')}</button>
    </div>`;
  if (!d.open) d.showModal();
}
function mark(id, on) {
  const i = get(id),
    old = i.done;
  if (old.includes(on)) return toast(T('Công việc đã hoàn thành'));
  i.done = [...old, on];
  i.mod = Date.now();
  try {
    save();
    toast(T('Cập nhật trạng thái thành công'));
  } catch (e) {
    i.done = old;
    toast(T('Lỗi: không cập nhật được trạng thái'));
  }
  render();
}
function check() {
  if (!me() || me().notify === false) return;
  const now = Date.now(),
    far = Math.ceil(Math.max(0, ...mine().map((i) => i.rem || 0)) / 1440) + 1;
  range(today(), plus(far)).forEach((o) => {
    const i = get(o.id),
      start = +new Date(o.on + 'T' + o.start);
    if (o.remOn && !o.isDone && !i.sent.includes(o.on) && now >= +when(o) && now < start + 60000) {
      i.sent.push(o.on);
      save();
      alarm(o);
    }
  });
}
function syncFail(m) {
  const d = $('#dlg');
  d.innerHTML = `
    <p>${T(m)}
    </p>
    <div class="row"><button onclick="$('#dlg').close();sync(true)">${T('Thử lại')}</button><button class="sub" onclick="$('#dlg').close()">${T('Đóng')}</button>
    </div>`;
  if (!d.open) d.showModal();
}
async function sync(manual) {
  const u = me();
  if (!u) return;
  if (!db.dir) {
    if (manual) toast(T('Vui lòng chọn thư mục đồng bộ'));
    return;
  }
  if (!navigator.onLine) {
    if (manual) syncFail('Không thể đồng bộ, hãy kiểm tra kết nối mạng');
    return;
  }
  if (busy) {
    if (manual) toast(T('Đang đồng bộ...'));
    return;
  }
  const last = u.last;
  if (manual) {
    toast(T('Đang đồng bộ...'));
    await new Promise((r) => setTimeout(r, 500));
  }
  await doSync(manual);
  if (!manual) return;
  if (u.last === last) syncFail('Đồng bộ thất bại, vui lòng kiểm tra thư mục');
  else toast(T('Đồng bộ thành công') + ' - ' + new Date(u.last).toLocaleString(LOC));
}
