// 加工対象の画像を取得
const previewImage = document.querySelector("#preview-image");

// 各スライダーを取得
const brightnessInput = document.querySelector("#brightness");
const saturationInput = document.querySelector("#saturation");
const blurInput = document.querySelector("#blur");
const grayscaleInput = document.querySelector("#grayscale");

// 現在値を表示するspan要素を取得
const brightnessValue = document.querySelector("#brightness-value");
const saturationValue = document.querySelector("#saturation-value");
const blurValue = document.querySelector("#blur-value");
const grayscaleValue = document.querySelector("#grayscale-value");

// リセットボタンを取得
const resetButton = document.querySelector("#reset-button");

// 画像に加工を反映する関数
const updateImageFilter = () => {
    const brightness = brightnessInput.value;
    const saturation = saturationInput.value;
    const blur = blurInput.value;
    const grayscale = grayscaleInput.value;

    previewImage.style.filter = `
        brightness(${brightness}%)
        saturate(${saturation}%)
        blur(${blur}px)
        grayscale(${grayscale}%)
    `;

    brightnessValue.textContent = brightness;
    saturationValue.textContent = saturation;
    blurValue.textContent = blur;
    grayscaleValue.textContent = grayscale;
};

// スライダーを動かしたときに加工を反映
brightnessInput.addEventListener("input", updateImageFilter);
saturationInput.addEventListener("input", updateImageFilter);
blurInput.addEventListener("input", updateImageFilter);
grayscaleInput.addEventListener("input", updateImageFilter);

// リセットボタン
resetButton.addEventListener("click", () => {
    brightnessInput.value = 100;
    saturationInput.value = 100;
    blurInput.value = 0;
    grayscaleInput.value = 0;

    updateImageFilter();
});