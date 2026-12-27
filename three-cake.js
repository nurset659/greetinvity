/* ==========================================================================
   BESTIE THREE.JS 3D CAKE & CANDLE ENGINE
   Aesthetic Bento Cake in Strawberry Pink (#FFDBDF) & Deep Rose (#F791A9)
   Interactive 360° Drag & Realistic Blow Candle Ritual
   ========================================================================== */

class Bestie3DCake {
    constructor(containerId) {
        this.containerId = containerId;
        this.container = null;
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.cakeGroup = null;
        this.flameMesh = null;
        this.flameLight = null;
        this.smokeParticles = [];
        this.isBlown = false;
        this.isDragging = false;
        this.prevMouseX = 0;
        this.targetRotY = 0;
        this.clock = null;
        this.animFrameId = null;
    }

    init() {
        this.container = document.getElementById(this.containerId);
        if (!this.container) return;

        // Clean any existing canvas
        this.container.innerHTML = '';

        const width = this.container.clientWidth || 320;
        const height = this.container.clientHeight || 240;

        // Scene & Clock
        this.scene = new THREE.Scene();
        this.clock = new THREE.Clock();

        // Camera
        this.camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 1000);
        this.camera.position.set(0, 4.5, 8.5);
        this.camera.lookAt(0, 0.4, 0);

        // Renderer
        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        this.renderer.setSize(width, height);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.shadowMap.enabled = true;
        this.container.appendChild(this.renderer.domElement);

        // Lights
        const ambientLight = new THREE.AmbientLight(0xfff5f7, 0.95);
        this.scene.add(ambientLight);

        const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
        dirLight.position.set(5, 10, 6);
        dirLight.castShadow = true;
        this.scene.add(dirLight);

        // Cake flame point light (warm yellow-orange)
        this.flameLight = new THREE.PointLight(0xffaa33, 1.8, 8);
        this.flameLight.position.set(0, 2.4, 0);
        this.scene.add(this.flameLight);

        // Build 3D Bento Cake
        this.buildCake();

        // Event listeners for dragging & touch
        this.setupInteraction();

        // Animation Loop
        this.animate = this.animate.bind(this);
        this.animate();

        // Handle Resize
        window.addEventListener('resize', () => this.handleResize());
    }

    buildCake() {
        this.cakeGroup = new THREE.Group();

        // 1. Cake Board (White gloss dish)
        const plateGeo = new THREE.CylinderGeometry(2.8, 3.0, 0.16, 48);
        const plateMat = new THREE.MeshStandardMaterial({
            color: 0xffffff,
            roughness: 0.25,
            metalness: 0.1
        });
        const plate = new THREE.Mesh(plateGeo, plateMat);
        plate.position.y = -0.08;
        plate.receiveShadow = true;
        this.cakeGroup.add(plate);

        // Lace doily under plate
        const doilyGeo = new THREE.CylinderGeometry(2.65, 2.65, 0.04, 36);
        const doilyMat = new THREE.MeshStandardMaterial({
            color: 0xffeef1,
            roughness: 0.6
        });
        const doily = new THREE.Mesh(doilyGeo, doilyMat);
        doily.position.y = 0.02;
        this.cakeGroup.add(doily);

        // 2. Bento Cake Sponge & Frosting Base (Strawberry Milk Pink #FFDBDF)
        const cakeGeo = new THREE.CylinderGeometry(2.1, 2.1, 1.6, 48);
        const cakeMat = new THREE.MeshStandardMaterial({
            color: 0xffdbdf,
            roughness: 0.38,
            metalness: 0.05
        });
        const cake = new THREE.Mesh(cakeGeo, cakeMat);
        cake.position.y = 0.85;
        cake.castShadow = true;
        cake.receiveShadow = true;
        this.cakeGroup.add(cake);

        // 3. Rose Cream Glaze on top (#F791A9)
        const topGlazeGeo = new THREE.CylinderGeometry(2.12, 2.12, 0.1, 48);
        const topGlazeMat = new THREE.MeshStandardMaterial({
            color: 0xf791a9,
            roughness: 0.25,
            metalness: 0.15
        });
        const topGlaze = new THREE.Mesh(topGlazeGeo, topGlazeMat);
        topGlaze.position.y = 1.65;
        this.cakeGroup.add(topGlaze);

        // 4. Cream Puffs / Pipings along top perimeter
        const puffCount = 14;
        const puffRadius = 1.95;
        const puffGeo = new THREE.SphereGeometry(0.18, 16, 16);
        const puffMat = new THREE.MeshStandardMaterial({
            color: 0xffffff,
            roughness: 0.3
        });

        for (let i = 0; i < puffCount; i++) {
            const angle = (i / puffCount) * Math.PI * 2;
            const puff = new THREE.Mesh(puffGeo, puffMat);
            puff.position.set(
                Math.cos(angle) * puffRadius,
                1.72,
                Math.sin(angle) * puffRadius
            );
            puff.scale.set(1, 1.35, 1);
            puff.castShadow = true;
            this.cakeGroup.add(puff);

            // Little strawberry slice on alternating puffs
            if (i % 2 === 0) {
                const berryGeo = new THREE.ConeGeometry(0.12, 0.24, 12);
                const berryMat = new THREE.MeshStandardMaterial({
                    color: 0x985463, // user berry color
                    roughness: 0.4
                });
                const berry = new THREE.Mesh(berryGeo, berryMat);
                berry.position.set(
                    Math.cos(angle) * (puffRadius - 0.05),
                    1.9,
                    Math.sin(angle) * (puffRadius - 0.05)
                );
                berry.rotation.x = Math.PI;
                this.cakeGroup.add(berry);
            }
        }

        // 5. Center Golden Pearl Sprinkle Hearts on Cake Surface
        const pearlGeo = new THREE.SphereGeometry(0.065, 12, 12);
        const pearlMat = new THREE.MeshStandardMaterial({
            color: 0xfef08a,
            metalness: 0.75,
            roughness: 0.2
        });

        for (let i = 0; i < 16; i++) {
            const pearl = new THREE.Mesh(pearlGeo, pearlMat);
            const r = 0.5 + Math.random() * 1.1;
            const a = Math.random() * Math.PI * 2;
            pearl.position.set(Math.cos(a) * r, 1.72, Math.sin(a) * r);
            this.cakeGroup.add(pearl);
        }

        // 6. Candle (Pastel Striped Cylinder in Center)
        const candleGeo = new THREE.CylinderGeometry(0.09, 0.09, 1.1, 24);
        const candleMat = new THREE.MeshStandardMaterial({
            color: 0xffffff,
            roughness: 0.4
        });
        const candle = new THREE.Mesh(candleGeo, candleMat);
        candle.position.set(0, 2.2, 0);
        candle.castShadow = true;
        this.cakeGroup.add(candle);

        // Candle wick
        const wickGeo = new THREE.CylinderGeometry(0.02, 0.02, 0.2, 8);
        const wickMat = new THREE.MeshBasicMaterial({ color: 0x333333 });
        const wick = new THREE.Mesh(wickGeo, wickMat);
        wick.position.set(0, 2.8, 0);
        this.cakeGroup.add(wick);

        // 7. Flame (Double Layer Glowing Tear-drop)
        const flameGeo = new THREE.ConeGeometry(0.12, 0.38, 16);
        flameGeo.translate(0, 0.19, 0);
        const flameMat = new THREE.MeshBasicMaterial({
            color: 0xffaa22
        });
        this.flameMesh = new THREE.Mesh(flameGeo, flameMat);
        this.flameMesh.position.set(0, 2.86, 0);
        this.cakeGroup.add(this.flameMesh);

        // Inner white hot core
        const coreGeo = new THREE.ConeGeometry(0.06, 0.22, 12);
        coreGeo.translate(0, 0.11, 0);
        const coreMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
        const coreMesh = new THREE.Mesh(coreGeo, coreMat);
        this.flameMesh.add(coreMesh);

        this.scene.add(this.cakeGroup);
    }

    setupInteraction() {
        const dom = this.renderer.domElement;

        const onStart = (clientX) => {
            this.isDragging = true;
            this.prevMouseX = clientX;
        };

        const onMove = (clientX) => {
            if (!this.isDragging) return;
            const delta = clientX - this.prevMouseX;
            this.cakeGroup.rotation.y += delta * 0.012;
            this.targetRotY = this.cakeGroup.rotation.y;
            this.prevMouseX = clientX;
        };

        const onEnd = () => {
            this.isDragging = false;
        };

        dom.addEventListener('mousedown', (e) => onStart(e.clientX));
        window.addEventListener('mousemove', (e) => onMove(e.clientX));
        window.addEventListener('mouseup', onEnd);

        dom.addEventListener('touchstart', (e) => {
            if (e.touches.length === 1) onStart(e.touches[0].clientX);
        }, { passive: true });

        window.addEventListener('touchmove', (e) => {
            if (e.touches.length === 1) onMove(e.touches[0].clientX);
        }, { passive: true });

        window.addEventListener('touchend', onEnd);
    }

    // Tiup Lilin (Extinguish Candle Flame & Spawn Smoke Particles)
    blowCandle() {
        if (this.isBlown) return;
        this.isBlown = true;

        // Shrink flame to 0
        if (this.flameMesh) {
            let scale = 1.0;
            const shrinkInterval = setInterval(() => {
                scale -= 0.15;
                if (scale <= 0) {
                    clearInterval(shrinkInterval);
                    this.cakeGroup.remove(this.flameMesh);
                    this.flameMesh = null;
                } else {
                    this.flameMesh.scale.set(scale, scale, scale);
                }
            }, 30);
        }

        // Dim light
        if (this.flameLight) {
            let intensity = this.flameLight.intensity;
            const dimInterval = setInterval(() => {
                intensity -= 0.2;
                if (intensity <= 0) {
                    clearInterval(dimInterval);
                    this.flameLight.intensity = 0;
                } else {
                    this.flameLight.intensity = intensity;
                }
            }, 30);
        }

        // Spawn realistic wispy white smoke particles
        this.spawnSmoke();

        // Canvas Confetti Celebration
        if (window.confetti) {
            window.confetti({
                particleCount: 80,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#FFDBDF', '#F791A9', '#985463', '#fef08a', '#ffffff']
            });
        }
    }

    spawnSmoke() {
        const smokeGeo = new THREE.SphereGeometry(0.08, 8, 8);
        const smokeMat = new THREE.MeshBasicMaterial({
            color: 0xeeeeee,
            transparent: true,
            opacity: 0.7
        });

        for (let i = 0; i < 18; i++) {
            const p = new THREE.Mesh(smokeGeo, smokeMat.clone());
            p.position.set(
                (Math.random() - 0.5) * 0.1,
                2.9 + Math.random() * 0.1,
                (Math.random() - 0.5) * 0.1
            );
            p.userData = {
                vy: 0.015 + Math.random() * 0.02,
                vx: (Math.random() - 0.5) * 0.01,
                vz: (Math.random() - 0.5) * 0.01,
                growth: 0.008 + Math.random() * 0.005,
                delay: i * 45
            };
            this.smokeParticles.push(p);
            this.cakeGroup.add(p);
        }
    }

    animate() {
        this.animFrameId = requestAnimationFrame(this.animate);

        const time = this.clock.getElapsedTime();

        // Idle slow rotation when not dragging
        if (!this.isDragging && this.cakeGroup) {
            this.cakeGroup.rotation.y += 0.004;
        }

        // Flame flicker animation
        if (this.flameMesh && !this.isBlown) {
            const flicker = Math.sin(time * 18) * 0.08 + Math.cos(time * 26) * 0.05;
            this.flameMesh.scale.x = 1 + flicker;
            this.flameMesh.scale.z = 1 + flicker;
            this.flameMesh.scale.y = 1 + Math.sin(time * 22) * 0.12;

            if (this.flameLight) {
                this.flameLight.intensity = 1.8 + Math.sin(time * 20) * 0.35;
            }
        }

        // Animate rising smoke particles
        if (this.smokeParticles.length > 0) {
            for (let i = this.smokeParticles.length - 1; i >= 0; i--) {
                const p = this.smokeParticles[i];
                p.position.y += p.userData.vy;
                p.position.x += p.userData.vx;
                p.position.z += p.userData.vz;
                p.scale.addScalar(p.userData.growth);
                p.material.opacity -= 0.009;

                if (p.material.opacity <= 0.02) {
                    this.cakeGroup.remove(p);
                    this.smokeParticles.splice(i, 1);
                }
            }
        }

        this.renderer.render(this.scene, this.camera);
    }

    handleResize() {
        if (!this.container || !this.renderer || !this.camera) return;
        const width = this.container.clientWidth;
        const height = this.container.clientHeight;
        if (width === 0 || height === 0) return;

        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
    }

    destroy() {
        if (this.animFrameId) {
            cancelAnimationFrame(this.animFrameId);
        }
    }
}

window.Bestie3DCake = Bestie3DCake;
