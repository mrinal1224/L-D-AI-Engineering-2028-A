const conversationMemory = []


export function getHistory(){
    return [...conversationMemory]
}


export function addMessage(role, content) {
    conversationMemory.push({ role, content })
    console.log(conversationMemory)
}


export function clearHistory(){
    conversationMemory.length = 0
}


