class Header {
    inputListeners = [];

    createHeader() {
        const headerTemplate = document.querySelector('#page-header-tpl');
        const fragment = document.createDocumentFragment();

        const node = headerTemplate.content.cloneNode(true);
        node.querySelector('.teamSearchInput').addEventListener("keyup", (e) => {
            this.inputListeners.forEach(listener => listener.call(null, e.target.value));
        });
        document.querySelector('.container').prepend(node);

    }

    registerInputListener(listener) {
        this.inputListeners.push(listener);
    }
}

export default Header;