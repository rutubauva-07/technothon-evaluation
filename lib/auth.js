/* let user = null;

function initGoogleSignIn() {
  google.accounts.id.initialize({
    client_id: 'YOUR_GOOGLE_CLIENT_ID', // Set in .env
    callback: handleCredentialResponse,
  });
  google.accounts.id.renderButton(
    document.getElementById('login'),
    { theme: 'outline', size: 'large' }
  );
}

async function handleCredentialResponse(response) {
  const profile = JSON.parse(atob(response.credential.split('.')[1]));
  const email = profile.email.toLowerCase();
  if (!email.endsWith('@ves.ac.in')) {
    alert('Access restricted to @ves.ac.in emails');
    return;
  }
  const users = await getSheetData('Users!A:B');
  const userRow = users.slice(1).find(row => row[0].toLowerCase() === email);
  if (!userRow) {
    alert('User not authorized');
    return;
  }
  user = { email, role: userRow[1] };
  document.getElementById('user-info').innerText = `${email} (${userRow[1]})`;
  document.getElementById('signout').style.display = 'block';
  document.getElementById('signout').onclick = () => {
    user = null;
    document.getElementById('user-info').innerText = '';
    document.getElementById('signout').style.display = 'none';
    showSection('login');
  };
  showSection('dashboard');
  loadDashboard();
} */