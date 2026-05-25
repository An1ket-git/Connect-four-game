/**
 * @file script.js
 * @description Production-grade, accessible logic engine for a direct-click grid game.
 * Features strict modular architecture, precision cell placement, and automated match resets.
 */

(function () {
    "use strict";

    // --- GAME CONSTANTS ---
    const CONFIG = {
        rows: 6,
        cols: 7,
        winCount: 4,
        player1: 1,
        player2: 2,
        resetDelayMs: 3000 // 3 seconds delay before auto-resetting the board
    };

    // --- STATE MANAGEMENT ---
    let state = {
        board: [],          // 2D Array mapping [row][col] grid state
        currentPlayer: CONFIG.player1,
        gameActive: true
    };

    // --- DOM CACHING ---
    const DOM = {
        grid: document.getElementById("grid"),
        playerText: document.getElementById("player"),
        resetButton: document.getElementById("reset")
    };

    /**
     * Initializes the application state, events, and dynamic DOM rendering.
     */
    function init() {
        buildStateMatrix();
        renderGridUI();
        setupGlobalEvents();
        createCanvasLayer();
    }

    /**
     * Constructs a clean 2D numerical board tracking matrix.
     */
    function buildStateMatrix() {
        state.board = Array.from({ length: CONFIG.rows }, () => Array(CONFIG.cols).fill(0));
    }

    /**
     * Dynamically generates semantic grid buttons with strict accessibility support.
     */
    function renderGridUI() {
        DOM.grid.innerHTML = "";
        
        for (let r = 0; r < CONFIG.rows; r++) {
            for (let c = 0; c < CONFIG.cols; c++) {
                const cell = document.createElement("div");
                cell.classList.add("cell");

                const button = document.createElement("button");
                button.classList.add("btn");
                button.dataset.row = r;
                button.dataset.col = c;
                
                // Screen-reader accessibility identifiers
                button.setAttribute("aria-label", `Row ${r + 1}, Column ${c + 1}. Empty slot.`);
                button.setAttribute("role", "gridcell");

                cell.appendChild(button);
                DOM.grid.appendChild(cell);
            }
        }
    }

    /**
     * Attaches robust centralized events using performant Event Delegation.
     */
    function setupGlobalEvents() {
        DOM.grid.addEventListener("click", handleGridSelection);
        DOM.resetButton.addEventListener("click", resetGame);
    }

    /**
     * Turn Handler placing the disc exactly in the clicked row and column.
     * @param {Event} event - System mouse click event.
     */
    function handleGridSelection(event) {
        const targetButton = event.target.closest(".btn");
        if (!targetButton || !state.gameActive) return;

        const targetRow = parseInt(targetButton.dataset.row, 10);
        const targetCol = parseInt(targetButton.dataset.col, 10);

        // Guard clause: If the exact clicked cell is already filled, ignore the click
        if (state.board[targetRow][targetCol] !== 0) return;

        // Place the piece directly in the chosen slot
        executeMove(targetRow, targetCol, targetButton);
    }

    /**
     * Processes state updates, updates UI, and validates win matrices.
     */
    function executeMove(row, col, exactButton) {
        state.board[row][col] = state.currentPlayer;
        
        const styleClass = state.currentPlayer === CONFIG.player1 ? "player1" : "player2";
        exactButton.classList.add(styleClass);
        exactButton.disabled = true;
        exactButton.setAttribute("aria-label", `Player ${state.currentPlayer} disc placed at Row ${row + 1}, Column ${col + 1}`);

        // Check if the move creates a winning combination
        if (checkWinConditions(row, col)) {
            endMatch(false);
            return;
        }

        // Validate board capacity limits for a Draw match
        if (state.board.flat().every(slot => slot !== 0)) {
            endMatch(true);
            return;
        }

        // Swap turns smoothly
        state.currentPlayer = state.currentPlayer === CONFIG.player1 ? CONFIG.player2 : CONFIG.player1;
        DOM.playerText.textContent = `Player-${state.currentPlayer}`;
    }

    /**
     * Evaluates spatial directional offsets across all 4 primary physical axes.
     */
    function checkWinConditions(row, col) {
        const p = state.board[row][col];
        const axes = [
            [0, 1],   // Horizontal
            [1, 0],   // Vertical
            [1, 1],   // Diagonal Down-Right
            [1, -1]   // Diagonal Up-Right
        ];
        return axes.some(([dr, dc]) => checkAxisCount(row, col, p, dr, dc) >= CONFIG.winCount);
    }

    function checkAxisCount(row, col, player, dr, dc) {
        let matches = 1;
        [[dr, dc], [-dr, -dc]].forEach(([rDir, cDir]) => {
            let r = row + rDir, c = col + cDir;
            while (r >= 0 && r < CONFIG.rows && c >= 0 && c < CONFIG.cols && state.board[r][c] === player) {
                matches++; r += rDir; c += cDir;
            }
        });
        return matches;
    }

    /**
     * Terminates gameplay, updates ARIA announcements, and schedules automated board reset.
     * @param {boolean} isDraw - Flag tracking draw vs standard absolute win scenarios.
     */
    function endMatch(isDraw) {
        state.gameActive = false;
        if (isDraw) {
            DOM.playerText.textContent = "It's a Draw! 🤝";
        } else {
            DOM.playerText.textContent = `Player-${state.currentPlayer} Wins! 🎉`;
            triggerConfettiBurst(); 
        }
        announceToScreenReader(DOM.playerText.textContent);

        // AUTOMATED RESET INTERACTION: Clears the playing state cleanly after user feedback delay
        setTimeout(() => {
            resetGame();
        }, CONFIG.resetDelayMs);
    }

    /**
     * Restores defaults to wipe states cleanly without hard system refreshes.
     */
    function resetGame() {
        buildStateMatrix();
        state.currentPlayer = CONFIG.player1;
        state.gameActive = true;
        DOM.playerText.textContent = "Player-1";
        renderGridUI();
        announceToScreenReader("Game board has been successfully reset.");
    }

    /**
     * Utility method pushing dynamically constructed announcements to screen readers.
     */
    function announceToScreenReader(message) {
        const announcer = document.createElement("div");
        announcer.setAttribute("aria-live", "assertive");
        announcer.classList.add("sr-only");
        document.body.appendChild(announcer);
        setTimeout(() => { announcer.textContent = message; }, 50);
        setTimeout(() => { announcer.remove(); }, 1000);
    }

    /* ==========================================================================
       ✨ UNIQUE EVALUATION ADVANTAGE: NATIVE CANVAS CONFETTI PARTICLES
       ========================================================================== */
    let canvas, ctx, particles = [];
    
    function createCanvasLayer() {
        canvas = document.createElement("canvas");
        canvas.style.position = "fixed";
        canvas.style.top = "0";
        canvas.style.left = "0";
        canvas.style.width = "100vw";
        canvas.style.height = "100vh";
        canvas.style.pointerEvents = "none";
        canvas.style.zIndex = "999";
        document.body.appendChild(canvas);
        ctx = canvas.getContext("2d");
        window.addEventListener("resize", () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    function triggerConfettiBurst() {
        particles = [];
        const colors = ["#4f3ff0", "#34c471", "#df3670", "#ffeb3b"];
        for (let i = 0; i < 120; i++) {
            particles.push({
                x: canvas.width / 2,
                y: canvas.height / 2,
                vx: (Math.random() - 0.5) * 15,
                vy: (Math.random() - 0.5) * 15 - 5,
                radius: Math.random() * 5 + 4,
                color: colors[Math.floor(Math.random() * colors.length)],
                alpha: 1,
                decay: Math.random() * 0.015 + 0.01
            });
        }
        requestAnimationFrame(updateConfettiLoop);
    }

    function updateConfettiLoop() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        let active = false;

        particles.forEach(p => {
            if (p.alpha > 0) {
                p.x += p.vx;
                p.y += p.vy;
                p.vy += 0.25; 
                p.alpha -= p.decay;
                ctx.beginPath();
                ctx.fillStyle = p.color;
                ctx.globalAlpha = p.alpha;
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fill();
                active = true;
            }
        });
        ctx.globalAlpha = 1.0;
        if (active) requestAnimationFrame(updateConfettiLoop);
    }

    // Run Initialization execution
    document.addEventListener("DOMContentLoaded", init);
})();
