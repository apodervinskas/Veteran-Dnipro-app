let toastTimer = null;
function toast(text){
  const t = document.getElementById('toast');
  t.textContent = text;
  t.style.opacity = '1';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.style.opacity = '0'; }, 1500);
}
function setActiveNav(el){
  document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
  el.classList.add('active');
  toast(el.textContent.trim() + ' (demo)');
}
// Fake state (client-side only)
function setSession(role){
  localStorage.setItem('vd_role', role);
}
function getSession(){
  return localStorage.getItem('vd_role');
}
function clearSession(){
  localStorage.removeItem('vd_role');
}
function protect(role){
  const r = getSession();
  if(r !== role){
    // if not logged in, send to login
    window.location.href = 'login.html';
  }
}
