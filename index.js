const audioEle = document.querySelector('audio');
const cvs = document.querySelector('canvas');
const ctx = cvs.getContext('2d');


// 初始化canvas的尺寸
function initCvs() {
    cvs.width = window.innerWidth * devicePixelRatio;
    cvs.height = (window.innerHeight / 2) * devicePixelRatio;
}
initCvs();


let isInit = false;
let analyser = null,
    buffer = null;
audioEle.addEventListener('play', () => {
    if (isInit) return;
    // 初始化
    const audioCtx = new AudioContext();    // 音频上下文
    const source = audioCtx.createMediaElementSource(audioEle);     // 音频源节点
    analyser = audioCtx.createAnalyser();     // 音频分析节点
    source.connect(analyser);
    analyser.fftSize = 512;
    buffer = new Uint8Array(analyser.frequencyBinCount);    // 类型化数组
    analyser.connect(audioCtx.destination);
    isInit = true
})

function draw() {
    requestAnimationFrame(draw);
    if (!isInit) return;

    // 清空画布
    const { width, height } = cvs;
    ctx.clearRect(0, 0, width, height);
    analyser.getByteFrequencyData(buffer);
    const len = buffer.length / 2.5;
    const count = len * 2;   // 画的柱状图的数量
    const barWidth = width / count;   // 单根柱状图的宽度
    ctx.fillStyle = '#78C5F7';
    for (let i = 0; i < len; i++) {
        // 画柱状图
        const v = buffer[i];
        const barHeight = (v / 255) * height;
        const x1 = i * barWidth + width / 2;
        const x2 = width / 2 - (i + 1) * barWidth;
        const y = height - barHeight;
        ctx.fillRect(x1, y, barWidth - 2, barHeight);
        ctx.fillRect(x2, y, barWidth - 2, barHeight);
    }
}

draw();