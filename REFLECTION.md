# Q1 - Reactivity
    When you type in the <textarea>, v-model updates the reactive sticky.text property in the stickies array. THe character count updates automatically because Vue reactivity tracks changes to the data. 
# Q2 - Deep Watch
    deep:true makes Vue watch changes inside the notes, not just the array itself. Without it, editing a stickies text wouldn't trigger saveToStorage().

# Q3 - localStorage
    1. localStorage stores strings.
    2. Because stickies is an array of objects, we have to use stringify() to convert it to a string to be able to store it in localStorage. 
    3. The data would stay as a string instead of an array so the app wouldn't work properly when reading the notes.

# Q4 - Delete logic
    1. filter() returns a new array with only the items that match the condition (like a filter). 
    2. We assign it back to this.stickies so that the original notes array updates in Vue
    3. We use !== to keep all notes except the ones with the matching id. (Not equal to)

# Q5 - Architecture decision
    Saving is implemented in a separate method so we can reuse it anywhere and not have to repeat the localStorage code.