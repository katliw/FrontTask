export default class TileList {

    container = document.querySelector('.allTilesContainer');
    tileTemplate = document.querySelector('#tile-tpl');

    constructor(teamsData) {
        this.teamsData = teamsData;
        this.addClearIconEventListener();
        this.render();
    }

    addClearIconEventListener() {
        const inputClearIcon = document.querySelector('.teamSearchInput__SearchIcon');
        inputClearIcon.addEventListener('click', () => this.clearInput());
    }

    render() {
        this.container.replaceChildren();
        const fragment = document.createDocumentFragment();

        for (const team of this.teamsData) {
            const node = this.tileTemplate.content.cloneNode(true);
            this.fillTeamRank(team, node);
            this.fillTeamName(team,node);
            this.setTeamImage(team, node);
            this.prepareScoreBar(team, node)
            this.fillWinDrawLossCount(team, node);
            this.fillTeamPoint(team, node);
            this.fillGoals(team, node);
            this.fillFormCircles(team, node);
            fragment.appendChild(node);
        }
        this.container.appendChild(fragment);
    }
    

    fillTeamRank(team, node) {
        node.querySelector('.teamRank').textContent = team.intRank;
    }

    fillTeamName(team, node) {
        node.querySelector('.teamName').textContent = team.strTeam;
    }

    fillGoals(team, node) {
        node.querySelector('.goalsFor').textContent = team.intGoalsFor;
        node.querySelector('.goalsAgainst').textContent = team.intGoalsAgainst;
        node.querySelector('.goalDifference').textContent = team.intGoalDifference;
    }

    prepareScoreBar(team, node) {
        const win = team.intWin;
        const draw = team.intDraw;
        const loss = team.intLoss;
        const numerOfGames = team.intPlayed;

        const winPercent = (win / numerOfGames) * 100;
        const drawPercent = (draw / numerOfGames) * 100;
        const lossPercent = (loss / numerOfGames) * 100;

        const winDiv = node.querySelector('.teamWinBar');
        const drawDiv = node.querySelector('.teamDrawBar');
        const lossDiv = node.querySelector('.teamLossBar');

        winDiv.setAttribute('style', `width: ${winPercent}%; height: 4px;`);
        drawDiv.setAttribute('style', `width: ${drawPercent}%; height: 4px;`);
        lossDiv.setAttribute('style', `width: ${lossPercent}%; height: 4px;`);
    }

    fillWinDrawLossCount(teamData, node) {
        node.querySelector('.teamWinNumber').textContent = teamData.intWin;
        node.querySelector('.teamDrawNumber').textContent = teamData.intDraw;
        node.querySelector('.teamLossNumber').textContent = teamData.intLoss;
    }

    fillTeamPoint(teamData, node) {
        node.querySelector('.teamPointsNumber').textContent = teamData.intPoints;
    }

    fillFormCircles(teamData, node) {
        const formCircles = node.querySelectorAll('.formCircle');
        for (let i = 0, j = 4; i < 5; i++, j--) {
            formCircles[j].textContent = teamData.strForm[i];
            formCircles[j].classList.add(`formCircle--${teamData.strForm[i]}`);
        }
    }

    setTeamImage(teamData, node) {
        const imgNode = node.querySelector('.teamImage');
        imgNode.setAttribute('src', teamData.strBadge);
    }

    filter(input) {
        const inputLowerCase = input.toLowerCase();
        const allTilesContainer = document.querySelector('.allTilesContainer');
        const allTilesContainerChildren = allTilesContainer.children;
        this.teamsData.forEach((team, index) => {
           if(!team.strTeam.toLowerCase().includes(inputLowerCase)) {
            allTilesContainerChildren.item(index).setAttribute('style', 'display:none');
           } else {
            allTilesContainerChildren.item(index).setAttribute('style', 'display:flex');
           }
           
        });
    }

    clearInput() {
        document.querySelector('.team-search-input').value = '';
        this.filter('');
    }
}