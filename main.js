/*  Minimal Game Engine Skeleton (Single File) */

class GameEngine {
    constructor(canvasId, width = 800, height = 600) {
        
        // Public properties
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext("2d");
        this.canvas.width = width;
        this.canvas.height = height;

        this.scenes = {};
        this.currentScene = null;
        this.lastTime = 0;
        this.running = false;

        // Internal setup
        this._setupInput();
    }

    /* ---------- PUBLIC METHODS ---------- */

    addScene(name, scene) {
        this.scenes[name] = scene;
    }

    start(sceneName) {
        if (!this.scenes[sceneName]) {
            console.error(`Scene '${sceneName}' not found`);
            return;
        }
        this.currentScene = this.scenes[sceneName];
        if (typeof this.currentScene.init === "function") {
            this.currentScene.init(this);
        }
        this.running = true;
        requestAnimationFrame(this._loop.bind(this));
    }

    /* ---------- INTERNAL METHODS ---------- */

    _setupInput() {
        // Example input handling
        this.keys = {};
        window.addEventListener("keydown", e => this.keys[e.key] = true);
        window.addEventListener("keyup", e => this.keys[e.key] = false);
    }

    _loop(timestamp) {
        if (!this.running) return;

        const dt = (timestamp - this.lastTime) / 1000; // delta time in seconds
        this.lastTime = timestamp;

        if (this.currentScene) {
            if (typeof this.currentScene.update === "function") {
                this.currentScene.update(dt);
            }
            if (typeof this.currentScene.render === "function") {
                this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
                this.currentScene.render(this.ctx);
            }
        }

        requestAnimationFrame(this._loop.bind(this));
    }
}

/* ---------- Example Scene Implementation ---------- */

class ExampleScene {
    init(engine) {
        this.engine = engine;
        this.x = 50;
        this.y = 50;
        this.speed = 100; // pixels per second
    }

    update(dt) {
        if (this.engine.keys["ArrowRight"]) this.x += this.speed * dt;
        if (this.engine.keys["ArrowLeft"]) this.x -= this.speed * dt;
        if (this.engine.keys["ArrowUp"]) this.y -= this.speed * dt;
        if (this.engine.keys["ArrowDown"]) this.y += this.speed * dt;
    }

    render(ctx) {
        ctx.fillStyle = "red";
        ctx.fillRect(this.x, this.y, 50, 50);
    }
}

/* ---------- Bootstrapping ---------- */
window.addEventListener("DOMContentLoaded", () => {
    const engine = new GameEngine("gameCanvas", 800, 600);
    engine.addScene("main", new ExampleScene());
    engine.start("main");
});
