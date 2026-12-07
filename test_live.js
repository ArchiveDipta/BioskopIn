const https = require('https');

const BASE_URL = 'https://bioskopin-production.up.railway.app';

function request(method, path, data = null, token = null) {
  return new Promise((resolve, reject) => {
    const url = new URL(BASE_URL + path);
    const options = {
      method: method,
      hostname: url.hostname,
      path: url.pathname + url.search,
      headers: {
        'Content-Type': 'application/json',
      },
    };

    if (token) {
      options.headers['Authorization'] = 'Bearer ' + token;
    }

    const req = https.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => (body += chunk));
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, body: body ? JSON.parse(body) : null });
        } catch (e) {
          resolve({ status: res.statusCode, raw: body });
        }
      });
    });

    req.on('error', reject);

    if (data) {
      req.write(JSON.stringify(data));
    }
    req.end();
  });
}

async function run() {
  console.log('=== MEMULAI PENGUJIAN LENGKAP (USERS, MOVIE UPLOAD/TRAILER, STUDIO, NO F&B) ===\n');

  const ts = Date.now();
  const adminEmail = 'admin_' + ts + '@test.com';
  const user1Email = 'user1_' + ts + '@test.com';
  const updatedUserEmail = 'user1_updated_' + ts + '@test.com';
  const pngBuffer = Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
    'base64',
  );

  // 0. Pastikan F&B sudah benar-benar dihapus
  console.log('0. Verifikasi F&B sudah dihapus...');
  const foodsCheck = await request('GET', '/foods');
  if (foodsCheck.status !== 404) {
    throw new Error('Endpoint /foods masih aktif! Status: ' + foodsCheck.status);
  }
  console.log('   GET /foods -> 404 (F&B berhasil dihapus)');

  // 1. Setup Akun Admin & Customer
  console.log('\n1. Registrasi Akun Admin & Customer...');
  const regAdmin = await request('POST', '/auth/register', {
    name: 'Admin Bioskop',
    email: adminEmail,
    password: 'password123',
    role: 'ADMIN',
  });
  const adminToken = regAdmin.body?.access_token;

  const regUser1 = await request('POST', '/auth/register', {
    name: 'Customer Pembeli',
    email: user1Email,
    password: 'password123',
    role: 'USER',
  });
  let user1Token = regUser1.body?.access_token;
  console.log('   Status Admin:', regAdmin.status, '| User 1:', regUser1.status);

  // 1B. Testing Users Endpoints (Profile, Edit, Upload Foto, Ganti Password)
  console.log('\n1B. Testing Users Endpoints (Profile, Edit, Upload Foto, Change Password)...');
  const profileRes = await request('GET', '/users/profile', null, user1Token);
  if (profileRes.status !== 200 || profileRes.body.password !== undefined) {
    throw new Error('GET /users/profile gagal atau password bocor: ' + JSON.stringify(profileRes.body));
  }

  const editUserRes = await request(
    'PATCH',
    '/users/profile',
    { name: 'Varo Edited', email: updatedUserEmail },
    user1Token,
  );
  if (editUserRes.status !== 200 || editUserRes.body.user?.name !== 'Varo Edited') {
    throw new Error('PATCH /users/profile gagal: ' + JSON.stringify(editUserRes.body));
  }

  const photoForm = new FormData();
  photoForm.append('photo', new Blob([pngBuffer], { type: 'image/png' }), 'avatar.png');
  const photoUploadRes = await fetch(BASE_URL + '/users/profile/photo', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + user1Token },
    body: photoForm,
  });
  const photoUploadBody = await photoUploadRes.json();
  if (photoUploadRes.status !== 201 || !photoUploadBody.imageUrl) {
    throw new Error('POST /users/profile/photo gagal: ' + JSON.stringify(photoUploadBody));
  }
  const avatarFetch = await fetch(photoUploadBody.imageUrl);
  if (avatarFetch.status !== 200) {
    throw new Error('Foto profil yang diupload tidak bisa dibuka: HTTP ' + avatarFetch.status);
  }
  console.log('   Foto profil terupload & bisa dibuka (HTTP 200):', photoUploadBody.imageUrl);

  const wrongPassRes = await request(
    'PATCH',
    '/users/change-password',
    { currentPassword: 'salah', newPassword: 'passwordBaru123' },
    user1Token,
  );
  if (wrongPassRes.status !== 401) {
    throw new Error('Password lama salah seharusnya ditolak 401, dapat: ' + wrongPassRes.status);
  }

  const changePassRes = await request(
    'PATCH',
    '/users/change-password',
    {
      currentPassword: 'password123',
      newPassword: 'passwordBaru123',
      confirmPassword: 'passwordBaru123',
    },
    user1Token,
  );
  if (changePassRes.status !== 200) {
    throw new Error('PATCH /users/change-password gagal: ' + JSON.stringify(changePassRes.body));
  }

  const reloginRes = await request('POST', '/auth/login', {
    email: updatedUserEmail,
    password: 'passwordBaru123',
  });
  if (reloginRes.status !== 201 || !reloginRes.body?.access_token) {
    throw new Error('Login dengan password baru gagal: ' + JSON.stringify(reloginRes.body));
  }
  user1Token = reloginRes.body.access_token;
  console.log('   Edit profil, upload foto, & ganti password sukses 100%!');

  // 2. Testing Kategori Film, Movie YouTube Trailer + Upload Poster, & Studio
  console.log('\n2. Testing Kategori Film, Movie (YouTube Trailer & Upload Poster), & Studio...');
  const categoriesRes = await request('GET', '/movies/categories');
  if (categoriesRes.status !== 200 || !categoriesRes.body.some((c) => c.name === 'Aksi')) {
    throw new Error('Gagal memuat kategori film default: ' + JSON.stringify(categoriesRes.body));
  }

  const movie = await request(
    'POST',
    '/movies',
    {
      title: 'Gladiator II',
      description: 'Epik koloseum Romawi',
      duration: 155,
      category: 'Aksi',
      ageRating: 'R13+',
      trailerUrl: 'https://www.youtube.com/watch?v=4rgYUipGJNo',
    },
    adminToken,
  );
  if (
    movie.status !== 201 ||
    movie.body.trailerEmbedUrl !== 'https://www.youtube.com/embed/4rgYUipGJNo'
  ) {
    throw new Error('Trailer YouTube movie gagal diproses: ' + JSON.stringify(movie.body));
  }

  const posterForm = new FormData();
  posterForm.append('poster', new Blob([pngBuffer], { type: 'image/png' }), 'poster.png');
  const posterUploadRes = await fetch(`${BASE_URL}/movies/${movie.body.id}/poster`, {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + adminToken },
    body: posterForm,
  });
  const posterUploadBody = await posterUploadRes.json();
  if (posterUploadRes.status !== 201 || !posterUploadBody.posterUrl) {
    throw new Error('POST /movies/:id/poster gagal: ' + JSON.stringify(posterUploadBody));
  }
  const posterFetch = await fetch(posterUploadBody.posterUrl);
  if (posterFetch.status !== 200) {
    throw new Error('Poster film yang diupload tidak bisa dibuka: HTTP ' + posterFetch.status);
  }
  console.log('   Poster film terupload & bisa dibuka (HTTP 200):', posterUploadBody.posterUrl);
  console.log('   Trailer Embed URL:', posterUploadBody.trailerEmbedUrl);

  const cinema = await request(
    'POST',
    '/cinemas',
    { name: 'Bioskop Ambarrukmo Mall ' + ts, city: 'Yogyakarta' },
    adminToken,
  );
  const studio = await request(
    'POST',
    '/studios',
    {
      cinemaId: cinema.body.id,
      movieId: movie.body.id,
      name: 'Studio 1',
      rows: 2,
      seatsPerRow: 4,
      screeningTimes: ['11:00', '13:45', '15:30', '17:15', '20:00'],
      startDate: '2026-12-03',
      endDate: '2026-12-19',
    },
    adminToken,
  );
  if (studio.status !== 201 || studio.body.movie?.trailerEmbedUrl !== 'https://www.youtube.com/embed/4rgYUipGJNo') {
    throw new Error('Studio tidak menampilkan detail movie/trailerEmbedUrl: ' + JSON.stringify(studio.body));
  }

  const startTime = new Date(Date.now() + 86400000).toISOString();
  const showtime = await request(
    'POST',
    '/showtimes',
    { movieId: movie.body.id, studioId: studio.body.id, startTime, price: 60000 },
    adminToken,
  );

  // 3. Testing Seat Hold
  console.log('\n3. Testing Kunci Kursi (Seat Hold 10 Menit)...');
  const seatsRes = await request('GET', `/showtimes/${showtime.body.id}/seats`);
  const seat1 = seatsRes.body[0].id;
  const seat2 = seatsRes.body[1].id;
  const hold = await request(
    'POST',
    `/showtimes/${showtime.body.id}/hold-seats`,
    { seatIds: [seat1, seat2] },
    user1Token,
  );
  console.log('   Status:', hold.status, '| Pesan:', hold.body.message);

  // 4. Checkout Order Tiket dengan Upload Bukti Pembayaran (picture)
  console.log('\n4. Testing Checkout Order Tiket + Upload Bukti Pembayaran (picture)...');
  const orderForm = new FormData();
  orderForm.append('showtimeId', String(showtime.body.id));
  orderForm.append('seatIds', JSON.stringify([seat1, seat2]));
  orderForm.append('picture', new Blob([pngBuffer], { type: 'image/png' }), 'bukti-bayar.png');

  const checkoutFetch = await fetch(BASE_URL + '/orders', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + user1Token },
    body: orderForm,
  });
  const checkoutBody = await checkoutFetch.json();
  if (checkoutFetch.status !== 201 || checkoutBody.status !== 'PENDING' || !checkoutBody.picture) {
    throw new Error('POST /orders dengan picture gagal: ' + JSON.stringify(checkoutBody));
  }
  const proofFetch = await fetch(checkoutBody.picture);
  if (proofFetch.status !== 200) {
    throw new Error('Foto bukti pembayaran tidak bisa dibuka: HTTP ' + proofFetch.status);
  }
  console.log('   Status:', checkoutFetch.status, '| Order ID:', checkoutBody.id, '| Status Pembayaran:', checkoutBody.status);
  console.log('   Picture tersimpan & bisa dibuka (HTTP 200):', checkoutBody.picture);
  const orderId = checkoutBody.id;
  const bookingCode = checkoutBody.bookingCode;

  // 5. Testing Admin View Bukti Pembayaran & Verifikasi (PENDING -> SUCCESS)
  console.log('\n5. Testing Admin View Bukti Pembayaran & Verifikasi...');
  const pendingOrders = await request('GET', '/orders/pending', null, adminToken);
  if (pendingOrders.status !== 200 || !pendingOrders.body.some((o) => o.id === orderId && o.picture)) {
    throw new Error('Admin tidak bisa melihat order PENDING beserta picture: ' + JSON.stringify(pendingOrders.body));
  }
  const adminViewProof = await request('GET', `/orders/${orderId}/payment-proof`, null, adminToken);
  if (adminViewProof.status !== 200 || adminViewProof.body.picture !== checkoutBody.picture) {
    throw new Error('GET /orders/:id/payment-proof gagal: ' + JSON.stringify(adminViewProof.body));
  }

  // Pastikan user biasa TIDAK bisa verifikasi pembayaran sendiri
  const selfVerifyAttempt = await request('PATCH', `/orders/${orderId}/verify-payment`, { status: 'SUCCESS' }, user1Token);
  if (selfVerifyAttempt.status !== 403) {
    throw new Error('User biasa seharusnya ditolak 403 saat verifikasi payment, dapat: ' + selfVerifyAttempt.status);
  }

  // Pastikan QR Code belum bisa dibuka sebelum diverifikasi Admin
  const qrBeforeVerify = await request('GET', `/orders/${orderId}/qrcode`, null, user1Token);
  if (qrBeforeVerify.status !== 400) {
    throw new Error('QR Code seharusnya ditolak 400 sebelum diverifikasi admin, dapat: ' + qrBeforeVerify.status);
  }

  // Admin menyetujui bukti pembayaran
  const verifyPayRes = await request('PATCH', `/orders/${orderId}/verify-payment`, { status: 'SUCCESS' }, adminToken);
  if (verifyPayRes.status !== 200 || verifyPayRes.body.status !== 'SUCCESS' || !verifyPayRes.body.paidAt) {
    throw new Error('PATCH /orders/:id/verify-payment gagal: ' + JSON.stringify(verifyPayRes.body));
  }
  console.log('   Admin memverifikasi pembayaran -> Status:', verifyPayRes.body.status, '| paidAt:', verifyPayRes.body.paidAt);

  // Testing upload proof terpisah & penolakan Admin (seat release)
  const seat3 = seatsRes.body[2].id;
  const order2 = await request('POST', '/orders', { showtimeId: showtime.body.id, seatIds: [seat3] }, user1Token);
  const uploadProofForm = new FormData();
  uploadProofForm.append('picture', new Blob([pngBuffer], { type: 'image/png' }), 'bukti-2.png');
  const uploadProof2 = await fetch(`${BASE_URL}/orders/${order2.body.id}/payment-proof`, {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + user1Token },
    body: uploadProofForm,
  });
  if (uploadProof2.status !== 201) {
    throw new Error('POST /orders/:id/payment-proof gagal: ' + uploadProof2.status);
  }
  const rejectPay = await request('PATCH', `/orders/${order2.body.id}/verify-payment`, { status: 'FAILED' }, adminToken);
  if (rejectPay.status !== 200 || rejectPay.body.status !== 'FAILED') {
    throw new Error('Admin reject payment gagal: ' + JSON.stringify(rejectPay.body));
  }
  const seatsAfterReject = await request('GET', `/showtimes/${showtime.body.id}/seats`);
  const seat3State = seatsAfterReject.body.find((s) => s.id === seat3);
  if (!seat3State?.isAvailable) {
    throw new Error('Kursi seharusnya kembali AVAILABLE setelah pembayaran ditolak Admin');
  }
  console.log('   Upload proof terpisah & reject admin (kursi dilepas kembali) sukses!');

  // 6. Testing QR Code E-Ticket
  console.log('\n6. Testing QR Code E-Ticket...');
  const qrRes = await request('GET', `/orders/${orderId}/qrcode`, null, user1Token);
  console.log('   Status:', qrRes.status, '| QR Code Image Valid:', qrRes.body.qrCodeDataUrl?.startsWith('data:image/png;base64,'));

  // 7. Testing Verifikasi Petugas Bioskop (Check-in)
  console.log('\n7. Testing Verifikasi Petugas Bioskop (Check-in)...');
  const checkinRes = await request('POST', '/orders/verify-ticket', { bookingCode }, adminToken);
  console.log('   Status:', checkinRes.status, '| Pesan:', checkinRes.body.message);

  // 8. Testing Review Film oleh Pembeli Tiket (Rating Double/Desimal)
  console.log('\n8. Testing Review Film oleh Pembeli Tiket (Rating Double)...');
  const reviewRes = await request(
    'POST',
    `/movies/${movie.body.id}/reviews`,
    { rating: 4.5, comment: 'Keren banget!' },
    user1Token,
  );
  if (reviewRes.status !== 201 || reviewRes.body.rating !== 4.5) {
    throw new Error('Rating desimal gagal disimpan: ' + JSON.stringify(reviewRes.body));
  }
  console.log('   Status:', reviewRes.status, '| Rating:', reviewRes.body.rating);

  console.log('\n========================================================================');
  console.log('🎉 SELURUH PENGUJIAN BERHASIL 100% (PAYMENT PROOF + ADMIN VERIFY)! 🎉');
  console.log('========================================================================');
}

run().catch((err) => {
  console.error('TEST GAGAL:', err);
  process.exit(1);
});
