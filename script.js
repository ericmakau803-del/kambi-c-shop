const startBack = document.getElementById("startBack");
const output = document.getElementById("output");

let html5QrCode;

startBack.addEventListener("click", () => {
  document.getElementById("reader").innerHTML = "";

  html5QrCode = new Html5Qrcode("reader");

  html5QrCode.start(
    { facingMode: { exact: "environment" } }, // BACK CAMERA ONLY
    {
      fps: 15,
      qrbox: 250
    },
    (decodedText) => {
      output.innerText = decodedText;
      navigator.vibrate(200);
      html5QrCode.stop();
    },
    (error) => {
      // ignore scan errors
    }
  );
});
