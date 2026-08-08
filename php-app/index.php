<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>How Web Works — PHP Stack</title>
    <link rel="stylesheet" href="/assets/style.css">
    <style>
        :root { --box-bg: #fff3cd; --box-border: #ffc107; --box-text: #856404; }
    </style>
</head>
<body>
    <header>
        <h1>How Web Works — PHP Stack</h1>
        <p>Aplikasi Edukasi Cara Kerja Website (Monolith PHP Demo)</p>
    </header>

    <div class="container">
        <nav>
            <ul>
                <li><a href="/index.php" class="active">Home (Info)</a></li>
                <li><a href="/ssr/products.php">1. SSR</a></li>
                <li><a href="/ssr/add-product.php">2. Form POST</a></li>
                <li><a href="/csr/index.html">3. CSR (API)</a></li>
                <li><a href="/api/products.php">4. API (JSON)</a></li>
                <li><a href="/hybrid/index.php">5. Hybrid</a></li>
            </ul>
        </nav>

        <div class="stack-switch">
            <a href="http://localhost:3000" class="btn btn-secondary">Ke Node.js Stack →</a>
        </div>

        <div class="card">
            <h2>Level 1: Apa yang terjadi ketika kamu membuka sebuah website?</h2>
            <p>Ketika kamu mengetik URL di browser dan menekan Enter, inilah alur perjalanan data dari komputer milikmu ke server:</p>
            
            <div class="diagram">User  ──>  Browser  ──>  Internet  ──>  Web Server (PHP)  ──>  Database (SQLite)</div>

            <h3>Simulasi Interaktif: 8 Langkah Request ke Response</h3>
            <p>Klik tombol di bawah untuk melihat proses tersebut satu per satu secara langsung:</p>

            <div class="steps-container">
                <div class="step" id="step1">
                    <div class="step-number">1</div>
                    <div><strong>Browser membuat HTTP Request:</strong> "Kirimkan data /api/products"</div>
                </div>
                <div class="step" id="step2">
                    <div class="step-number">2</div>
                    <div><strong>Request dikirim via Internet:</strong> Paket data bergerak melalui jaringan router & kabel internet.</div>
                </div>
                <div class="step" id="step3">
                    <div class="step-number">3</div>
                    <div><strong>Server menerima Request:</strong> Web server membaca header & endpoint yang diminta.</div>
                </div>
                <div class="step" id="step4">
                    <div class="step-number">4</div>
                    <div><strong>Server Query ke Database:</strong> <code>SELECT * FROM products</code> dieksekusi di SQLite.</div>
                </div>
                <div class="step" id="step5">
                    <div class="step-number">5</div>
                    <div><strong>Database Mengembalikan Data:</strong> SQLite menyerahkan array data produk ke server.</div>
                </div>
                <div class="step" id="step6">
                    <div class="step-number">6</div>
                    <div><strong>Server Mengirim HTTP Response:</strong> Data produk dikonversi ke JSON dan dikirim ke browser.</div>
                </div>
                <div class="step" id="step7">
                    <div class="step-number">7</div>
                    <div><strong>Browser Menerima Data JSON:</strong> JavaScript mengolah data dari respons.</div>
                </div>
                <div class="step" id="step8">
                    <div class="step-number">8</div>
                    <div><strong>Browser Menampilkan Halaman:</strong> Data dirender menjadi tampilan di layar.</div>
                </div>
            </div>

            <div class="btn-row">
                <button class="btn" id="btnSimulate" onclick="startSimulation()">Simulasikan Request</button>
                <button class="btn btn-secondary" id="btnReset" onclick="resetSimulation()" disabled>Reset</button>
            </div>

            <div class="learn-box">
                <h4>Kenapa Project Manager Perlu Memahami Ini?</h4>
                <p>Ketika pengguna mengeluh "Website lemot", kamu tahu di mana letak masalahnya: Apakah jaringan internet slow? Apakah query database terlalu berat? Atau rendering browser yang memakan memori?</p>
            </div>
        </div>

        <div class="footer">
            <p>How Web Works — PHP Stack</p>
        </div>
    </div>

    <script>
        // Konstanta durasi simulasi
        const STEP_MS = 2000;        // Jeda antar langkah simulasi (milidetik)
        const SIM_WAIT_SECONDS = 12; // Delay server via ?wait= (12 detik agar data tiba tepat di langkah 7)

        let currentStep = 0;
        let running = false;

        /**
         * Menjalankan simulasi 8 langkah sambil mengirim request asli ke /api/simulate.php.
         */
        async function startSimulation() {
            if (running) return;
            running = true;
            document.getElementById('btnSimulate').disabled = true;
            document.getElementById('btnReset').disabled = true;
            resetSteps();

            // 1. Browser Request
            nextStep(); // Step 1
            const dataPromise = fetch('/api/simulate.php?wait=' + SIM_WAIT_SECONDS).then(r => r.json());

            // 2. Simulasi alur proses
            await new Promise(r => setTimeout(r, STEP_MS));
            nextStep(); // Step 2
            await new Promise(r => setTimeout(r, STEP_MS));
            nextStep(); // Step 3
            await new Promise(r => setTimeout(r, STEP_MS));
            nextStep(); // Step 4
            await new Promise(r => setTimeout(r, STEP_MS));
            nextStep(); // Step 5
            await new Promise(r => setTimeout(r, STEP_MS));
            nextStep(); // Step 6
            await new Promise(r => setTimeout(r, STEP_MS));
            nextStep(); // Step 7

            // 3. Tunggu data dan tampilkan ke layar
            await new Promise(r => setTimeout(r, STEP_MS));
            const data = await dataPromise;
            nextStep(); // Step 8
            renderData(data);
        }

        /**
         * Menampilkan data JSON yang diterima dari server.
         * Memakai textContent agar HTML berbahaya tidak tereksekusi (anti XSS).
         * @param {Object} data - Respons JSON dari /api/simulate.php.
         */
        function renderData(data) {
            const existing = document.getElementById('simulation-data');
            const container = existing || document.createElement('div');
            container.id = 'simulation-data';
            container.className = 'card';
            container.style.background = '#e6f4ea';
            container.innerHTML = '';

            const title = document.createElement('h3');
            title.textContent = 'Data yang diterima:';
            const pre = document.createElement('pre');
            pre.textContent = JSON.stringify(data.products, null, 2);

            container.appendChild(title);
            container.appendChild(pre);
            if (!existing) {
                document.querySelector('.container').appendChild(container);
            }
        }

        /**
         * Maju ke langkah simulasi berikutnya dan berhenti setelah langkah ke-8.
         */
        function nextStep() {
            currentStep++;
            if (currentStep > 8) {
                running = false;
                document.getElementById('btnReset').disabled = false;
                return;
            }
            document.getElementById('step' + currentStep).classList.add('active');
            if (currentStep === 8) {
                running = false;
                document.getElementById('btnReset').disabled = false;
            }
        }

        /**
         * Mengosongkan semua langkah aktif dan panel data simulasi.
         */
        function resetSteps() {
            for (let i = 1; i <= 8; i++) {
                document.getElementById('step' + i).classList.remove('active');
            }
            const dataView = document.getElementById('simulation-data');
            if (dataView) dataView.remove();
        }

        /**
         * Mengembalikan simulasi ke kondisi awal (tombol aktif kembali).
         */
        function resetSimulation() {
            currentStep = 0;
            resetSteps();
            document.getElementById('btnSimulate').disabled = false;
            document.getElementById('btnReset').disabled = true;
        }
    </script>
</body>
</html>
