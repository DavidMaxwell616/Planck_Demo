const categories = [
    { name: "Arcade & Sports", color: "#ffbd69", description: "Pool, pinball, soccer and arcade experiments.",
        demos: ["8-Ball", "Asteroid", "Pinball", "Shuffle", "Soccer"] },
    { name: "Vehicles & Motion", color: "#79d9c8", description: "Drive, walk and explore forces in motion.",
        demos: ["ApplyForce", "Car", "CharacterCollision", "ConveyorBelt", "TheoJansen"] },
    { name: "Building & Stacking", color: "#9eb4ff", description: "Towers, bridges and structures under pressure.",
        demos: ["Boxes", "Breakable", "Bridge", "Cantilever", "CompoundShapes", "Dominos", "HeavyOnLight", "HeavyOnLightTwo", "Pyramid", "SphereStack", "Tiles", "VerticalStack"] },
    { name: "Joints & Machines", color: "#cfabff", description: "Connect moving parts into mechanical systems.",
        demos: ["BasicSliderCrank", "Chain", "DistanceJoint", "Gears", "Mobile", "MobileBalanced", "MotorJoint", "Prismatic", "Pulleys", "Revolute", "RopeJoint", "SliderCrank", "Web"] },
    { name: "Collisions & Shapes", color: "#ff98aa", description: "Explore contacts, geometry and collision detection.",
        demos: ["BulletTest", "CollisionFiltering", "CollisionProcessing", "ContinuousTest", "ConvexHull", "DistanceTest", "DynamicTreeTest", "EdgeShapes", "EdgeTest", "OneSidedPlatform", "PolyCollision", "PolyShapes", "RayCast", "SensorTest", "ShapeCast", "ShapeEditing", "TimeOfImpact"] },
    { name: "Physics Lab", color: "#a9d981", description: "Experiment with bodies, friction and bouncing.",
        demos: ["AddPair", "BodyTypes", "Confined", "Mixer", "Tumbler", "VaryingFriction", "VaryingRestitution"] }
];

export default class SplashScene extends Phaser.Scene {
    constructor() {
        super("SplashScene");
    }

    create() {
        const dragThreshold = 8;
        let activePointer = null;
        let pressedObject = null;
        let dragStartX = 0;
        let dragStartY = 0;
        let cameraStartY = 0;
        let wasDragged = false;
        const movedPastThreshold = (pointer) =>
            Math.hypot(pointer.x - dragStartX, pointer.y - dragStartY) > dragThreshold;
        const isClick = (pointer, object) =>
            pointer === activePointer && pressedObject === object &&
            !wasDragged && !movedPastThreshold(pointer);
        const text = (x, y, label, style = {}) => this.add.text(x, y, label, {
            fontFamily: "Arial", fontSize: "18px", color: "#dfe5ef", ...style
        });
        const fixed = (object) => object.setScrollFactor(0).setDepth(1001);
        const total = categories.reduce((sum, category) => sum + category.demos.length, 0);

        // Intercept input over cards scrolled behind the fixed header.
        this.add.rectangle(600, 132, 1200, 264, 0x111722)
            .setScrollFactor(0).setDepth(1000).setInteractive();
        fixed(text(50, 28, "PLANCK.JS  /  DEMO ARCADE", {
            fontSize: "20px", fontStyle: "bold", color: "#8fa1ff"
        }));
        fixed(text(50, 64, "Find your next physics playground.", {
            fontSize: "36px", fontStyle: "bold", color: "#f5f7fb"
        }));
        fixed(text(50, 116, `${total} official demos. Pick a category and explore.`, { color: "#afb7c7" }));
        const localButton = fixed(text(968, 62, "LOCAL DEMO  >", {
            fontSize: "16px", fontStyle: "bold", color: "#8fa1ff",
            backgroundColor: "#20283a", padding: { x: 16, y: 14 }
        })).setInteractive({ useHandCursor: true });
        localButton.on("pointerup", (pointer) => {
            if (isClick(pointer, localButton)) this.scene.start("PlayGame");
        });

        let content = [];
        let maxScroll = 0;
        const tabs = [];
        const showCategory = (selected) => {
            content.forEach((object) => object.destroy());
            content = [];
            tabs.forEach(({ button, category }) => {
                const active = selected === category;
                button.setBackgroundColor(active ? "#6475dd" : "#20283a");
                button.setColor(active ? "#ffffff" : "#b7c1d6");
            });
            let y = 290;
            const visible = selected ? [selected] : categories;
            visible.forEach((category) => {
                content.push(text(50, y, `${category.name}  /  ${category.demos.length}`, {
                    fontSize: "24px", fontStyle: "bold", color: category.color
                }));
                content.push(text(50, y + 34, category.description, { fontSize: "16px", color: "#939fb5" }));
                const cardsY = y + 70;
                category.demos.forEach((demo, index) => {
                    const label = demo.replace(/([a-z0-9])([A-Z])/g, "$1 $2");
                    const card = text(50 + (index % 4) * 278, cardsY + Math.floor(index / 4) * 86,
                        `${label}\nOPEN DEMO  >`, {
                            fontSize: "17px", backgroundColor: "#171e2b",
                            padding: { x: 16, y: 12 }, fixedWidth: 266, fixedHeight: 74, lineSpacing: 8
                        }).setInteractive({ useHandCursor: true });
                    card.on("pointerover", () => card.setColor(category.color).setBackgroundColor("#232e42"));
                    card.on("pointerout", () => card.setColor("#dfe5ef").setBackgroundColor("#171e2b"));
                    card.on("pointerup", (pointer) => {
                        if (!isClick(pointer, card)) return;
                        window.open(`https://piqnt.com/planck.js/${encodeURIComponent(demo)}`, "_blank", "noopener,noreferrer");
                    });
                    content.push(card);
                });
                y = cardsY + Math.ceil(category.demos.length / 4) * 86 + 30;
            });
            content.push(text(50, y, "Official demos open in a new tab. Scroll or drag to browse.", {
                fontSize: "15px", color: "#939fb5"
            }));
            const contentHeight = Math.max(800, y + 60);
            maxScroll = contentHeight - 800;
            this.cameras.main.setBounds(0, 0, 1200, contentHeight);
            this.cameras.main.setScroll(0, 0);
        };
        [null, ...categories].forEach((category, index) => {
            const count = category ? category.demos.length : total;
            const label = `${category ? category.name : "All Demos"} (${count})`;
            const button = fixed(text(50 + (index % 4) * 278, 160 + Math.floor(index / 4) * 46, label, {
                fontSize: "16px", fontStyle: "bold", padding: { x: 12, y: 10 }, fixedWidth: 266, fixedHeight: 38
            })).setInteractive({ useHandCursor: true });
            tabs.push({ button, category });
            button.on("pointerup", (pointer) => {
                if (isClick(pointer, button)) showCategory(category);
            });
        });
        showCategory(null);

        this.input.on("wheel", (_pointer, _gameObjects, _deltaX, deltaY) => {
            this.cameras.main.setScroll(0, Phaser.Math.Clamp(this.cameras.main.scrollY + deltaY * .55, 0, maxScroll));
        });
        this.input.on("pointerdown", (pointer, gameObjects) => {
            activePointer = pointer;
            pressedObject = gameObjects[0];
            dragStartX = pointer.x;
            dragStartY = pointer.y;
            cameraStartY = this.cameras.main.scrollY;
            wasDragged = false;
        });
        this.input.on("pointermove", (pointer) => {
            if (!pointer.isDown || pointer !== activePointer) return;
            wasDragged = wasDragged || movedPastThreshold(pointer);
            if (!wasDragged) return;
            this.cameras.main.setScroll(0, Phaser.Math.Clamp(cameraStartY + (dragStartY - pointer.y), 0, maxScroll));
        });
    }
}
