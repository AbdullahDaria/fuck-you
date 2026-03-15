document.getElementById("Login-btn").addEventListener('click', function () {
  let inputLogin = document.getElementById('input-number');
  let inputLoginvalu = inputLogin.value;
  let inputpass = document.getElementById('input-pass');
  let inputpassvalu = inputpass.value;
  if (inputLoginvalu == '01923951501' && inputpassvalu == '1234') {
    console.log('login sescse');
window.location.href = "new.html";

  } else {
    console.log('login falid');
    alert('login faild')

  }
})
