function plantFlower(duration) {
    const garden = document.getElementById('garden');
    const img = document.createElement('img');
    
    // 逻辑：时间 >= 60min 产出特等植被，否则随机
    let type = duration >= 60 ? 'spec_ginkgo' : 'flow_sakura'; 
    
    // 一树四变算法
    const variant = Math.floor(Math.random() * 4) + 1;
    img.src = `assets/plants/${type}_${variant}.png`;
    
    img.className = 'plant';
    img.style.left = Math.random() * 70 + '%';
    img.style.bottom = Math.random() * 20 + '%';
    img.style.transform = `scale(${Math.random() * 0.5 + 0.5})`;
    
    garden.appendChild(img);
}