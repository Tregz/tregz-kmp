<script>
    const canvas = document.getElementById("canvas");
    const context = canvas.getContext("2d");
    let sizing;
    let bark = "#ddeedd";
    let foliage = [];

    window.onload = function() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        let count = Math.round(canvas.width/20);
        for (let i = 0; i < count; i++) setTimeout(drawTree, 50 * i);
        setTimeout(drawFoliage, count * 50)
    }

    function angle(previous) {
        return previous + real(canvas.height/100 + Math.round(Math.random()*50));
    }

    function curve(node, straight) {
        if (straight && node.curve != null) return -node.curve;
        else return real(Math.floor(Math.random()*5) + 1);
    }

    function drawBranch(node, curve, sizing, color) {
        let reduction = Math.random() * 2;
        if (reduction > 1) reduction = 1;
        let radius = node.radius*reduction;
        context.beginPath();
        context.strokeStyle = color;
        context.lineWidth = radius;
        context.moveTo(node.x, node.y);
        let a = angle(node.angle);
        let multiplier = a*Math.PI/180 + real(Math.random()/2);
        let x = node.x + sizing*Math.cos(multiplier);
        let y = node.y - sizing*Math.sin(multiplier)
        let end = { x: x, y: y, angle: a, curve: curve, radius: radius };
        context.bezierCurveTo(node.x, node.y, node.x + curve, node.y + curve, end.x, end.y);
        context.stroke();
        return end;
    }

    function drawBranches(nodes, color) {
        let reduction = Math.round(50 + Math.random()*20)/100
        sizing = sizing*reduction;
        let new_nodes = [];
        for (let i = 0; i < nodes.length; i++) {
            let node = nodes[i];
            node.radius = node.radius*reduction;
            let straight = Math.random() >= 0.5;
            let c = curve(node, straight);
            new_nodes.push(drawBranch(node, c, sizing + c, color));
            if (straight) straight = false;
            else straight = Math.random() >= 0.5;
            c = curve(node, straight);
            new_nodes.push(drawBranch(node, c, sizing - c, color));
            if (straight) straight = false;
            else straight = Math.random() >= 0.5;
            c = curve(node, straight);
            new_nodes.push(drawBranch(node, c, sizing + c * 2, color));
            if (straight) straight = false;
            c = curve(node, straight);
            new_nodes.push(drawBranch(node, c, sizing - c * 2, color));
        }
        foliage[foliage.length] = nodes
        if(sizing > 10) setTimeout(drawBranches(new_nodes, color), 50);
    }

    function drawFoliage() {
        for (let i = 0; i < foliage.length; i++) drawLeaves(i);
    }

    function drawLeaves(i) {
        setTimeout(function() {
            context.beginPath();
            context.lineWidth = 1;
            context.strokeStyle = shaded("#cceecc");
            let sizing = 5;
            let leaves = foliage[i]
            for (let i = 0; i < leaves.length; i++) {
                let node = leaves[i];
                let multiplier = node.angle*Math.PI/180;
                let end = { x: node.x + real(sizing*Math.cos(multiplier)), y: node.y + real(sizing*Math.sin(multiplier)) };
                drawLeaf(node, sizing/5, end);
            }
            context.stroke();
        }, 10 * i);
    }

    function drawLeaf(node, curve, end, inverted = false) {
        context.moveTo(node.x, node.y);
        context.bezierCurveTo(node.x, node.y, node.x + curve, end.y + curve, end.x, end.y);
        if (!inverted) drawLeaf(node, -curve, end, true);
    }

    function drawTree() {
        let height = canvas.height;
        let width = canvas.width
        let tallness = height/((Math.random()*5 + 5)*2) + Math.round(Math.random()*50);
        sizing = tallness;
        let root = width*0.5 + real(Math.floor(Math.random()*50) + 1)*width*0.01;
        let color = shaded("#ddeedd");
        drawTrunk(root, height, 10, color);
        sizing = tallness/2;
        drawTrunk(root, height - tallness/2, 7, color);
        sizing = tallness/3;
        drawTrunk(root, height - tallness/2 - tallness/3, 3, color);
    }

    function drawTrunk(root, height, radius, color) {
        let curve = real(Math.floor(Math.random()*5) + 1);
        let nodes = [];
        let trunk = { x: root, y: height - sizing - 50, angle: 90, radius: radius };
        nodes.push(trunk);
        context.beginPath();
        context.strokeStyle = color;
        context.moveTo(trunk.x, height - 50);
        context.bezierCurveTo(trunk.x, height - 100, trunk.x + curve, trunk.y , trunk.x, trunk.y);
        context.lineWidth = trunk.radius;
        context.stroke();
        drawBranches(nodes, color)
    }

    function real(number) {
        return number*(Math.random() < 0.5 ? -1 : 1);
    }

    function shaded(color) {
        let percent = -0.1*Math.random();
        let f = parseInt(color.slice(1), 16);
        let t = percent < 0 ? 0 :255;
        let p = percent < 0 ? percent * -1 : percent;
        let r = f >> 16, g = f >> 8&0x00FF, b = f&0x0000FF;
        let red = 0x1000000+(Math.round((t-r)*p)+r)*0x10000;
        let green = (Math.round((t-g)*p)+g)*0x100;
        let blue = Math.round((t-b)*p)+b;
        return "#"+(red+green+blue).toString(16).slice(1);
    }

</script>