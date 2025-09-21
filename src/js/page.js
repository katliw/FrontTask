import initInlineSVG from './inline-svg.js';
import Header from './header.js';
import TileList from './tileList.js';

export default class PremierLeaguePage {
    apiUrl = 'https://www.thesportsdb.com/api/v1/json/123/lookuptable.php?l=4328&s=2024-2025';
    initialized = false;
    teamsData;
    headerClass;

    constructor() {
        this.addInlineSvgScriptOnPageLoad();
        this.renderHeader();
        this.addDataFetchEventListener();
    }

    addInlineSvgScriptOnPageLoad() {
        document.addEventListener("DOMContentLoaded", () => {
            initInlineSVG();
        });
    }

    renderHeader() {
        this.headerClass = new Header();
        this.headerClass.createHeader();
    }

    addDataFetchEventListener() {
        document.addEventListener('scroll', () => {
            if (!this.initialized) {
                this.initialized = true;
                this.renderTileList();
            }
        });
    }

    renderTileList() {
        fetch(this.apiUrl)
            .then(response => response.json())
            .then(data => {
                this.teamsData = data;
                const tileList = new TileList(this.teamsData.table);
                this.headerClass.registerInputListener(e => tileList.filter(e));
            })
            .catch(r => {
                console.warn("Something went wrong while rendering tile list", r)
                this.initialized = false;
            });
    }
}
