// ==UserScript==
// @name         Spouse Display
// @namespace    http://tampermonkey.net/
// @version      2025-08-13
// @description  try to take over the world!
// @author       You
// @match        https://www.torn.com/travelagency.php
// @match        https://www.torn.com/page.php?sid=travel
// @icon         data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==
// @grant    GM.getValue
// @grant    GM.setValue
// @grant    GM.deleteValue
// ==/UserScript==
(async function () {
    'use strict';
    // ----------------CODE AFTER HERE-------------------//
    const key = localStorage.getItem("TornApiKey");
    // OVERIDES //
    const $get = (selector) => document.querySelector(selector); const $create = (tag) => document.createElement(tag); const log = console.log;
    const GMSet = async (key, value) => { try { await GM.setValue(key, value); console.log('Value set successfully'); } catch (err) { console.error('Error setting value:', err); } };
    const GMGet = async (key, deflt) => { try { const data = await GM.getValue(key, deflt); if (data !== undefined) { return data; } else { return false; } } catch (err) { console.error('Error setting value:', err); } };
    const GMDelete = (key) => { GM.deleteValue(key) }

    // GLOBAL VARIABLES //
    let data = GMGet("data");
    let user = GMGet("user_data");
    let spouseDisplay = GMGet("spouse_data");
    let mergedDisplay;
    let filteredItems;
    let filters = [];
    const logStyle = 'background-color: darkblue; color: white; font-style: italic; border: 5px solid hotpink; font-size: 2em;';
    /* Resets TEMP*/
    GMDelete("local_data");
    GMDelete("local_user");
    GMDelete("local_spouse");
    log("%cAll data reset", logStyle)
    /**/
    log("%cSPOUSE DISPLAY - made by d00dleD", logStyle);
    log("%cLOCALKEY - %s", logStyle, key)

    // BUILDING BLOCKS //
    function hr() { const hr0 = $create("hr"); hr0.id = "hr0"; hr0.style.borderTopLeftRadius = "5px !important"; hr0.style.borderBottomLeftRadius = "5px !important"; hr0.className = "page-head-delimiter border-round m-top10 m-bottom10"; return hr0; };

    const tbb = $create("tbody");
    function cr_displayth(d) { if (!d) return; const th = $create('th'); d.textContent = d; return th };
    function cr_displaytd(d) { if (!d) return; const td = $create("td"); td.textContent = d; return td; };

    /*
    function cr_displaytr(d) {

        return tr
    }
    function cr_createtbody(d) {
        if (!d) return;
        const tableBody = $create("tbody");
        log("%ctbody data %o", logStyle, d);
        d.forEach((i) => {
            const item = d[i];
            if (!item) return;
            const itemrow = cr_displaytr();

        });

    }
*/
    // FETCH FUNCTIONS //
    async function fetchBackupData() { const backupdata = await fetch("https://github.com/saucedontsauce/torn-spouse-script/data.json"); const json = JSON.parse(backupdata); log("%cBACKUP DATA RECEIVED %O", logStyle, json); return json };
    async function fetchUserData() { log("%cFetching user", logStyle); try { const data = await fetch("https://api.torn.com/v2/user?selections=profile,display,timestamp&key=" + key); const json = data.json(); if (!json.error) return json; } catch (err) { GMDelete("localkey"); log(err); }; };
    async function fetchSpouseData(id) { log("%cFetching spouse", logStyle); try { const data = await fetch(`https://api.torn.com/v2/user/${id}?selections=display,timestamp&key=${key}`); const json = data.json(); if (!json.error) return json; } catch (err) { GMDelete("localkey"); log(err); } };

    if (!data) { log("%cNo local data present", logStyle); const backupdata = await fetchBackupData(); GMSet("data", JSON.stringify(backupdata)); log("%cLocal data set to: %O", logStyle, backupdata); } else { data = await JSON.parse(data); };
    if (!user) { log("%cNo local user data present", logStyle); const newUserData = await fetchUserData(); user = newUserData; GMSet('user_data', JSON.stringify(newUserData)) } else { const jsonuser = await JSON.parse(user); if (Math.floor((jsonuser.timestamp * 1000) - 21600) <= Date.now()) { const newUserData = await fetchUserData(); user = newUserData; GMSet('user_data', JSON.stringify(newUserData)); } else { log("%cLocal user data present and valid", logStyle); user = { ...jsonuser }; }; }
    if (!spouse && user.married.spouse_id) { log("%cHas spouse but no data", logStyle); const newSpouseData = await fetchSpouseData(user.married.spouse_id); spouse = newSpouseData; GMSet('local_spouse', JSON.stringify(newSpouseData)); } else { jsonspouse = await JSON.parse(spouse); if (Math.floor((jsonspouse.timestamp * 1000) - 21600) <= Date.now()) { const newSpouseData = await fetchSpouseData(user.married.spouse_id); spouse = newSpouseData; GMSet('local_spouse', JSON.stringify(newSpouseData)); } else { log("%cLocal spouse data present and valid", logStyle); spouse = { ...jsonspouse }; } };

    function JoinData() {
        user.display.forEach(i => {
            //console.log({...dd[i.name]})
            mergedDisplay[i.name] = { ...i, ...data[i.name] };
            mergedDisplay[i.name].my_quantity = i.quantity;
            mergedDisplay[i.name].spouse_quantity = 0;
        });
        if (spouse) {
            spouse.display.forEach(i => {
                if (mergedDisplay[i.name]) {
                    mergedDisplay[i.name] = { ...jd[i.name], spouse_quantity: i.quantity, quantity: mergedDisplay[i.name].quantity += i.quantity };

                } else {
                    mergedDisplay[i.name] = { ...i, spouse_quantity: i.quantity, my_quantity: 0 };
                }
            })
        }
    }
    // CREATE DISPLAYS FUNCTIONS //
    function createSignInForm() {
        function keyinput() { const ki = $create("input"); ki.setAttribute('type', 'text'); ki.setAttribute('placeholder', 'Enter your API key'); ki.setAttribute('id', 'apiKey'); ki.setAttribute('required', 'true'); ki.setAttribute("data-lpignore", "true"); ki.setAttribute("autocomplete", "off"); ki.style.backgroundColor = "white"; ki.style.border = "1px solid"; ki.style.borderRadius = "5px"; ki.style.backgroundImage = "linear-gradient(0deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)"; ki.style.padding = "10px"; ki.style.lineHeight = "14px"; ki.style.marginRight = "8px"; ki.style.borderColor = "#ddd"; return ki; };
        function button() { ks = $create("button"); ks.setAttribute('type', 'submit'); ks.setAttribute('id', 'submitApiKey'); ks.setAttribute('aria-label', 'submitApibutton'); ks.setAttribute('i-data', 'submitApibutton'); ks.textContent = 'Submit'; ks.className = 'torn-btn'; return ks; };
        function form() {
            const f = $create("form");
            f.style.display = "flex";
            f.style.justifyContent = "space-evenly";
            f.style.alignItems = "center";
            f.style.gap = "1rem";
            f.addEventListener('submit', (e) => {
                e.preventDefault();
                log('form submitted: %s', $get("#apiKey").value);
                localStorage.setItem("TornApiKey", $get("#apiKey").value)
            });

            const ki = cr_ki();
            f.appendChild(ki);
            const ks = cr_ks();
            f.appendChild(ks);
            return f;
        };

        function innerwrapper() {
            const fw = $create("div");//FORM wrapper
            fw.textContent = "Use this to set your api key for spouse display"
            const hr1 = $create("hr");//hr
            hr1.className = "page-head-delimiter m-top10 m-bottom10"
            hr1.style.borderRadius = 0;
            hr1.style.borderRadius = '5px';
            fw.appendChild(hr1);
            fw.className = "msg border-round";
            fw.style.width = "auto !important";
            const f = form();
            fw.appendChild(f);
            return fw
        };

        function formwrapper() {
            const akfd = u.ce("div");
            akfd.className = "delimiter border-round";
            akfd.style.borderRadius = 0;
            akfd.style.borderRadius = '5px';
            const innerWrapper = innerwrapper();
            akfd.appendChild(innerWrapper);
            return akfd
        };

        const formObject = u.$create("div");//FORM outer wrapper
        formObject.className = "flex border-round info-msg";
        formObject.style.alignItems = "center";
        const formwrap = formwrapper();
        formObject.appendChild(formwrap);
        return formObject;
    };
    function createFilterForm() {
        const filterWrapper = $create("div");

        const types = ["Plushie", "Flower"];
        const countries = [];

        const handleFilterClick = (e) => {
            console.log("filter clicked")
        };

        const typeRow = $create("div")
        types.forEach((s) => {
            const item = $create("span");
            item.dataset.type = "type";
            item.dataset.value = s;
            item.dataset.active = s;
            item.addEventListener("click", handleFilterClick);
            typeRow.appendChild(item);
        });

        filterWrapper.appendChild(typeRow);
        return filterWrapper
    };
    function createItemDisplay() {

    };
    // RENDER FUNCTIONS //
    function renderSignInForm() {
        log("%cKey absent", logStyle);
        let travelAgentTargetDiv = $get("div.wrapper")//travel agent target
        if (travelAgentTargetDiv) { //only if in travel agent
            const hr = hr();
            travelAgentTargetDiv.insertAdjacentElement('afterend', hr);
            const signinform = createSignInForm();//whats you
            travelAgentTargetDiv.insertAdjacentElement('afterend', signinform);
        }
    };
    function renderFilterForm() {
        log("%cKey absent", logStyle);
        let travelAgentTargetDiv = $get("div.wrapper")//travel agent target
        if (travelAgentTargetDiv) { //only if in travel agent
            const hr = hr();
            travelAgentTargetDiv.insertAdjacentElement('afterend', hr);
            const filterform = createFilterForm();//whats you
            travelAgentTargetDiv.insertAdjacentElement('afterend', filterform);
        }
    };
    function renderItemDisplay() {

    };

    log("%cData: %o", logStyle, data); // CHECK STATE
    log("%cUser: %o", logStyle, user); // CHECK STATE
    log("%cSpouse: %o", logStyle, spouse); // CHECK STATE
    log("%cJoined: %o", logStyle, mergedDisplay); // CHECK STATE
    log("%cFiltered: %o", logStyle, []); // CHECK STATE

    // DO STUFF //

    function rerenderList() {
        log("%cNeed list render ", logStyle);
        $get('#itemdisplay').innerHTML = cr_dl(ff());
    };

    if (key) {
        const lai = $get("#skip-to-content");
        const lti = false;//flying
        const lta = window.location.href === "https://www.torn.com/travelagency.php";//travel agents*
        if (lai) {
            log("%cAbroad", logStyle);
            renderItemDisplay();
            renderFilterForm();
        } else if (lti) {
            log("%cFlying", logStyle);

        } else if (lta) {
            log("%cTravel Agency", logStyle);
            let travelAgentTarget = get$("div.wrapper")//travel agent target
            const br = hr();
            travelAgentTarget.insertAdjacentElement('afterend', br);
            const displaylist = createItemDisplay();//displaylist
            travelAgentTarget.insertAdjacentElement('afterend', displaylist);// makes sure display appears after filter
            const filterlist = createFilterForm();
            tat.insertAdjacentElement('afterend', filterlist);
        } else {
            log("%cShit the bed", logStyle);

        };
    } else {
        renderSignInForm()
    }
})();