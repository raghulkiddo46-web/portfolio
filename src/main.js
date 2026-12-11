import './style.css';
import * as THREE from 'three';

document.querySelector('#app').innerHTML = `
  <header class="navbar">
    <a href="#" class="logo">RAGHUL<span>.</span></a>
    <nav>
      <a href="#home">Home</a>
      <a href="#about">About</a>
      <a href="#skills">Skills</a>
      <a href="#projects">Projects</a>
      <a href="#contact">Contact</a>
    </nav>
    <a href="#contact" class="nav-btn">Let's Talk</a>
  </header>

  <main>
    <section class="hero" id="home">
      <div class="hero-content">
        <p class="tag">WELCOME TO MY PORTFOLIO</p>
        <h1>Hi, I'm <span>Veera Raghul D</span></h1>
        <h2>Computer Science Developer</h2>
        <p class="description">
          I am a B.Tech student passionate about programming,
          technology and building creative digital solutions.
        </p>
        <div class="hero-buttons">
          <a href="#projects" class="primary-btn">Explore Projects</a>
          <a href="#contact" class="secondary-btn">Contact Me</a>
        </div>
      </div>
      <div class="three-container" id="three-container"></div>
    </section>

    <section class="section" id="about">
      <p class="tag">GET TO KNOW ME</p>
      <h2>About <span>Me</span></h2>
      <p>
        I am Veera Raghul D, pursuing B.Tech at
        Prathyusha Engineering College. I enjoy learning
        new technologies and developing useful applications.
      </p>
    </section>

    <section class="section" id="skills">
      <p class="tag">WHAT I KNOW</p>
      <h2>Technical <span>Skills</span></h2>
      <div class="cards">
        <div class="skill-card">Java</div>
        <div class="skill-card">Python</div>
        <div class="skill-card">C</div>
        <div class="skill-card">C++</div>
        <div class="skill-card">HTML</div>
      </div>
    </section>

    <section class="section" id="projects">
      <p class="tag">MY WORK</p>
      <h2>Featured <span>Projects</span></h2>
      <div class="cards">
        <div class="project-card">
          <h3>Image Portal</h3>
          <p>A web-based image management project.</p>
        </div>
        <div class="project-card">
          <h3>Resume Analyzer</h3>
          <p>A project concept for analyzing resumes.</p>
        </div>
        <div class="project-card">
          <h3>Interview Preparation Platform</h3>
          <p>An interview practice platform project.</p>
        </div>
      </div>
      <p class="note">Update these project details to reflect your completed work.</p>
    </section>

    <section class="section" id="experience">
      <p class="tag">MY JOURNEY</p>
      <h2>Internship <span>Experience</span></h2>
      <div class="project-card">
        <h3>Plant Green Inertia</h3>
        <p>Internship experience.</p>
      </div>
    </section>

    <section class="section" id="contact">
      <p class="tag">GET IN TOUCH</p>
      <h2>Let's <span>Connect</span></h2>
      <p>Email: <a href="mailto:raghulkiddo46@gmail.com">
        raghulkiddo46@gmail.com
      </a></p>
    </section>
  </main>

  <footer>© 2026 Veera Raghul D. All rights reserved.</footer>
`;

const container = document.getElementById('three-container');

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
    60,
    container.clientWidth / container.clientHeight,
    0.1,
    100
);
camera.position.z = 4;

const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(container.clientWidth, container.clientHeight);
container.appendChild(renderer.domElement);

const geometry = new THREE.IcosahedronGeometry(1.35, 1);
const material = new THREE.MeshStandardMaterial({
    color: 0x7777ff,
    wireframe: true,
    emissive: 0x2929aa,
    emissiveIntensity: 1.5
});

const sphere = new THREE.Mesh(geometry, material);
scene.add(sphere);

const light = new THREE.PointLight(0x8b5cf6, 25);
light.position.set(3, 3, 4);
scene.add(light);

scene.add(new THREE.AmbientLight(0xffffff, 1));

function animate() {
    requestAnimationFrame(animate);
    sphere.rotation.x += 0.003;
    sphere.rotation.y += 0.005;
    renderer.render(scene, camera);
}

animate();

window.addEventListener('resize', () => {
    const width = container.clientWidth;
    const height = container.clientHeight;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
});