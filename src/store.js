// FILE: src/store.js
export const Store = {
    state: {},
    listeners: new Set(),
    setState(newState) {
        this.state = { ...this.state, ...newState };
        this.listeners.forEach(listener => listener(this.state));
    },
    subscribe(listener) {
        this.listeners.add(listener);
        return () => this.listeners.delete(listener);
    },
    getState() {
        return this.state;
    }
};