Vue.createApp({
    data() {
        return {
            stickies: [],
            storageKey: "sticky-notes-simple"
        };
    },

    mounted() {
        // In Commit 4:
        // - Replace this with a call to loadFromStorage().
        this.loadFromStorage();
    
    },

    methods: {

        // ================================
        // COMMIT 3 — Add & Delete
        // ================================

        addStickie() {
            // Add a new object to this.stickies
            this.stickies.push({
            // Required structure:
            // { id: ..., text: "" }
            id: (crypto?.randomUUID?.() || (Date.now() + Math.random())), // For id: - Use crypto.randomUUID() if available - Otherwise use a fallback (Date.now() + Math.random())
            text: "",
            //QUESTION 10////////////
            colour: "yellow"//default pastel
            });
        },

        deleteStickie(id) {
            // Remove the note that matches the provided id.
            // Use Array.filter()
            // Reassign the result back to this.stickies
            this.stickies = this.stickies.filter(sticky => sticky.id != id);
        },

        // ================================
        // COMMIT 5 — Clear All
        // ================================

        clearAll() {
            // TODO (Commit 5):
            // 1. Use confirm("Delete all notes?")
            if (confirm("Delete all notes?")) {  // 2. If confirmed:
                // - Clear the stickies array
                this.stickies = [];
                // - Remove the localStorage item using this.storageKey
                localStorage.removeItem(this.storageKey);
            }
       
        },

        // ================================
        // Helper — Character Count
        // ================================

        charCount(text) {
            // This is already complete.
            // Returns the length of the text or 0 if empty.
            return (text ?? "").length;
        },

        // ================================
        // COMMIT 4 — Persistence
        // ================================

        saveToStorage() {
            // TODO (Commit 4):
            // Save this.stickies to localStorage.
            // Must use:
            // JSON.stringify(...)
            localStorage.setItem(this.storageKey, JSON.stringify(this.stickies));   //same as how we did watch in markdown editor
        },

        loadFromStorage() {
            // TODO (Commit 4):
            // Load notes from localStorage.
            const savedStickies = localStorage.getItem(this.storageKey); //this whole structure is like mounted from markdown editor
            if (savedStickies) {
                this.stickies = JSON.parse(savedStickies); // Must: - Use JSON.parse(...)
            } else {
                this.stickies = []; // - If nothing exists, set this.stickies = []
            }
            
            // In Commit 4:
            // - Call this method from mounted().
            // - Remove hard-coded notes from Commit 2.
        }, 

        //QUESTION 10////////////
        cycleColour(id) {
            const colours = ["yellow", "green", "blue", "pink"];
            const sticky = this.stickies.find(s => s.id === id);
            const currentIndex = colours.indexOf(sticky.colour);
            sticky.colour = colours[(currentIndex + 1) % colours.length];
        }
    },

    watch: {
        stickies: {
            handler() {
                // TODO (Commit 4):
                // Call this.saveToStorage() here so edits
                // auto-save without clicking any button.
                this.saveToStorage();
            },
            deep: true
        }
    }
}).mount("#app");