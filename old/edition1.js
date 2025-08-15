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
    // Variables
    GM.deleteValue("local_data");
    const bd = {
        "Kitten Plushie": {
            "location": "City",
            "type": "Plushie",
            "price": 50,
            "img-src": "https://www.torn.com/images/items/215/large.png",
            "target": 0
        },
        "Sheep Plushie": {
            "location": "City",
            "type": "Plushie",
            "price": 25,
            "img-src": "https://www.torn.com/images/items/186/large.png",
            "target": 0
        },
        "Teddy Bear Plushie": {
            "location": "City",
            "type": "Plushie",
            "price": 30,
            "img-src": "https://www.torn.com/images/items/187/large.png",
            "target": 0
        },
        "Jaguar Plushie": {
            "location": "Mexico",
            "type": "Plushie",
            "price": 10000,
            "img-src": "https://www.torn.com/images/items/258/large.png",
            "target": 0
        },
        "Dahlia": {
            "location": "Mexico",
            "type": "Flower",
            "price": 300,
            "img-src": "https://www.torn.com/images/items/260/large.png",
            "target": 0
        },
        "Wolverine Plushie": {
            "location": "Canada",
            "type": "Plushie",
            "price": 30,
            "img-src": "https://www.torn.com/images/items/261/large.png",
            "target": 0
        },
        "Crocus": {
            "location": "Canada",
            "type": "Flower",
            "price": 600,
            "img-src": "https://www.torn.com/images/items/263/large.png",
            "target": 0
        },
        "Banana Orchid": {
            "location": "Cayman Islands",
            "type": "Flower",
            "price": 4000,
            "img-src": "https://www.torn.com/images/items/617/large.png",
            "target": 0
        },
        "Stingray Plushie": {
            "location": "Cayman Islands",
            "type": "Plushie",
            "price": 400,
            "img-src": "https://www.torn.com/images/items/618/large.png",
            "target": 0
        },
        "Orchid": {
            "location": "Hawaii",
            "type": "Flower",
            "price": 700,
            "img-src": "https://www.torn.com/images/items/264/large.png",
            "target": 0
        },
        "Heather": {
            "location": "UK",
            "type": "Flower",
            "price": 5000,
            "img-src": "https://www.torn.com/images/items/267/large.png",
            "target": 0
        },
        "Nessie Plushie": {
            "location": "UK",
            "type": "Plushie",
            "price": 200,
            "img-src": "https://www.torn.com/images/items/266/large.png",
            "target": 0
        },
        "Red Fox Plushie": {
            "location": "UK",
            "type": "Plushie",
            "price": 1000,
            "img-src": "https://www.torn.com/images/items/268/large.png",
            "target": 0
        },
        "Ceibo Flower": {
            "location": "Argentina",
            "price": 500,
            "type": "Flower",
            "img-src": "https://www.torn.com/images/items/271/large.png",
            "target": 0
        },
        "Monkey Plushie": {
            "location": "Argentina",
            "type": "Plushie",
            "price": 400,
            "img-src": "https://www.torn.com/images/items/269/large.png",
            "target": 0
        },
        "Edelweiss": {
            "location": "Switzerland",
            "type": "Flower",
            "price": 900,
            "img-src": "https://www.torn.com/images/items/272/large.png",
            "target": 0
        },
        "Chamois Plushie": {
            "location": "Switzerland",
            "type": "Plushie",
            "price": 400,
            "img-src": "https://www.torn.com/images/items/273/large.png",
            "target": 0
        },
        "Cherry Blossom": {
            "location": "Japan",
            "type": "Flower",
            "price": 500,
            "img-src": "https://www.torn.com/images/items/277/large.png",
            "target": 0
        },
        "Panda Plushie": {
            "location": "China",
            "type": "Plushie",
            "price": 400,
            "img-src": "https://www.torn.com/images/items/274/large.png",
            "target": 0
        },
        "Peony": {
            "location": "China",
            "type": "Flower",
            "price": 5000,
            "img-src": "https://www.torn.com/images/items/276/large.png",
            "target": 0
        },
        "Camel Plushie": {
            "location": "UAE",
            "type": "Plushie",
            "price": 14000,
            "img-src": "https://www.torn.com/images/items/384/large.png",
            "target": 0
        },
        "Tribulus Omanense": {
            "location": "UAE",
            "type": "Flower",
            "price": 6000,
            "img-src": "https://www.torn.com/images/items/385/large.png",
            "target": 0
        },
        "Lion Plushie": {
            "location": "South Africa",
            "type": "Plushie",
            "price": 400,
            "img-src": "https://www.torn.com/images/items/281/large.png",
            "target": 0
        },
        "African Violet": {
            "location": "South Africa",
            "type": "Flower",
            "price": 2000,
            "img-src": "https://www.torn.com/images/items/282/large.png",
            "target": 0
        },

    }

    class Util {
        cs = 'background-color: darkblue; color: white; font-style: italic; border: 5px solid hotpink; font-size: 2em;';
        $ = (selector) => document.querySelector(selector);
        st = (cb, t) => setTimeout(cb, t);
        ce = (tag) => document.createElement(tag);
        gv = async (k, d) => {
            try {
                const v = await GM.getValue(k, d); // Replace with your actual key and value
                if (v !== undefined) {
                    return v
                } else {
                    return false
                }
            } catch (err) {
                console.error('Error setting value:', err);
            }
        };
        sv = async (k, v) => {
            try {
                await GM.setValue(k, v); // Replace with your actual key and value
                console.log('Value set successfully');
            } catch (err) {
                console.error('Error setting value:', err);
            }
        };
        fu = async (k) => {
            console.log("%cFetching user", this.cs)
            try {
                const data = await fetch("https://api.torn.com/v2/user?selections=profile,display,timestamp&key=" + k)
                const json = data.json();
                if (!json.error) return json;
            } catch (err) {
                GM.deleteValue("localkey");
                console.error(err);
            }
        };
        fs = async (k, id) => {
            console.log("%cFetching spouse", this.cs)
            try {
                const data = await fetch(`https://api.torn.com/v2/user/${id}?selections=display,timestamp&key=${k}`)
                const json = data.json();
                if (!json.error) return json;
            } catch (err) {
                GM.deleteValue("localkey");
                console.error(err);
            }
        };
    }
    const u = new Util();
    const k = localStorage.getItem("TornApiKey"); //await u.gv("local-key");
    // utils
    function cr_hr0() {
        const hr0 = u.ce("hr");//hr
        hr0.id = "hr0";
        hr0.style.borderTopLeftRadius = "5px !important";
        hr0.style.borderBottomLeftRadius = "5px !important";
        hr0.className = "page-head-delimiter border-round m-top10 m-bottom10";
        return hr0;
    };
    function cr_fl() {
        function cr_akfd() {
            const akfd = u.ce("div");
            akfd.className = "delimiter border-round";
            akfd.style.borderRadius = 0;
            akfd.style.borderRadius = '5px';
            const fw = cr_fw();
            akfd.appendChild(fw);
            return akfd
        };
        function cr_f() {
            const f = u.ce("form");
            f.style.display = "flex";
            f.style.justifyContent = "space-evenly";
            f.style.alignItems = "center";
            f.style.gap = "1rem";

            f.addEventListener('submit', (e) => {
                e.preventDefault();
                // do things here
                console.log('form submitted: %s', u.$("#apiKey").value);
                localStorage.setItem("TornApiKey", u.$("#apiKey").value)
            });
            // add things here
            return f;
        };
        function cr_fw() {
            const fw = u.ce("div");//FORM wrapper
            fw.textContent = "Use this to set your api key for spouse display"
            const hr1 = u.ce("hr");//hr
            hr1.className = "page-head-delimiter m-top10 m-bottom10"
            hr1.style.borderRadius = 0;
            hr1.style.borderRadius = '5px';
            fw.appendChild(hr1);
            fw.className = "msg border-round";
            fw.style.width = "auto !important";
            const f = cr_f();
            fw.appendChild(f);
            return fw
        };

        const akf = u.ce("div");//FORM outer wrapper
        akf.className = "flex border-round info-msg";
        akf.style.alignItems = "center";
        const akfd = cr_akfd();
        akf.appendChild(akfd);
        akfd.style.marginBottom = '10px';
        akfd.id = 'filterdisplay';
        return akf;
    };
    function cr_dl(data) {
        if (!data) return;
        function cr_dth(data) { if (!data) return; const d = u.ce('th'); d.textContent = data; return d };//display td
        function cr_dtd(data) { if (!data) return; const td = u.ce("td"); td.textContent = data; return td; };//display td
        function cr_dtr() { const tr = u.ce("tr"); return tr };//display tr
        function cr_dt(data) {
            console.log(data)
            if (!data || data.length === 0) return;

            const tbh = u.ce("thead");
            const thr = cr_dtr();
            console.log(data)
            Object.keys(data[Object.keys(data)[0]]).forEach((i) => {
                console.log(i);
                const th = cr_dth(i)
                thr.appendChild(th)
            });
            tbh.appendChild(thr);

            const tbb = u.ce("tbody");


            const tb = u.ce("table");
            tb.appendChild(tbh);
            tb.appendChild(tbb);

            return tb
        };

        const akf = u.ce("div");//FORM outer wrapper
        akf.className = "flex border-round info-msg";
        akf.style.alignItems = "center";
        const akfd = cr_dt(data);
        akf.appendChild(akfd);
        akf.id = 'itemdisplay';
        return akf;
    };

    function cr_akf() {
        function cr_ki() {
            const ki = u.ce("input");
            ki.setAttribute('type', 'text'); // Set input type to text
            ki.setAttribute('placeholder', 'Enter your API key'); // Placeholder text
            ki.setAttribute('id', 'apiKey'); // Set an ID for the input
            ki.setAttribute('required', 'true');
            ki.setAttribute("data-lpignore", "true");
            ki.setAttribute("autocomplete", "off");
            ki.style.backgroundColor = "white";
            ki.style.border = "1px solid";
            ki.style.borderRadius = "5px";
            ki.style.backgroundImage = "linear-gradient(0deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)";
            ki.style.padding = "10px";
            ki.style.lineHeight = "14px";
            ki.style.marginRight = "8px";
            ki.style.borderColor = "#ddd";
            return ki;
        };
        function cr_ks() {
            const ks = u.ce("button");
            ks.setAttribute('type', 'submit'); // Set button type to button
            ks.setAttribute('id', 'submitApiKey'); // Set an ID for the button
            ks.setAttribute('aria-label', 'submitApibutton');
            ks.setAttribute('i-data', 'submitApibutton');
            ks.textContent = 'Submit';
            ks.className = 'torn-btn';
            return ks
        };
        function cr_akfd() {
            const akfd = u.ce("div");
            akfd.className = "delimiter border-round";
            akfd.style.borderRadius = 0;
            akfd.style.borderRadius = '5px';
            const fw = cr_fw();
            akfd.appendChild(fw);
            return akfd
        };
        function cr_f() {
            const f = u.ce("form");
            f.style.display = "flex";
            f.style.justifyContent = "space-evenly";
            f.style.alignItems = "center";
            f.style.gap = "1rem";

            f.addEventListener('submit', (e) => {
                e.preventDefault();
                console.log('form submitted: %s', u.$("#apiKey").value);
                localStorage.setItem("TornApiKey", u.$("#apiKey").value)
            });
            const ki = cr_ki();
            f.appendChild(ki);
            const ks = cr_ks();
            f.appendChild(ks);
            return f;
        };
        function cr_fw() {
            const fw = u.ce("div");//FORM wrapper
            fw.textContent = "Use this to set your api key for spouse display"
            const hr1 = u.ce("hr");//hr
            hr1.className = "page-head-delimiter m-top10 m-bottom10"
            hr1.style.borderRadius = 0;
            hr1.style.borderRadius = '5px';
            fw.appendChild(hr1);
            fw.className = "msg border-round";
            fw.style.width = "auto !important";
            const f = cr_f();
            fw.appendChild(f);
            return fw
        };

        const akf = u.ce("div");//FORM outer wrapper
        akf.className = "flex border-round info-msg";
        akf.style.alignItems = "center";
        const akfd = cr_akfd();
        akf.appendChild(akfd);
        return akf;
    };// key input form, use as template for style, inherits/mimics torn classes






    // ROLL BALL
    console.log("%cSPOUSE DISPLAY - made by d00dleD", u.cs);
    console.log("%cLOCALKEY - %s", u.cs, k)
    if (k) {
        // manage state l=local d=data
        var dd = false;
        var ud = false;
        var sd = false;
        var fl = [];
        const ldd = await u.gv("local_data"); // includes targets | mutable
        const lud = await u.gv("local_user");// user display  | updates
        const lsd = await u.gv("local_spouse");// spouse display  | updates
        let jd = false;//joined data// joined display | auto generates

        if (!ldd) {
            console.log("%cNo local data present", u.cs);
            u.sv("local_data", JSON.stringify(bd));
            dd = { ...bd }
            console.log("%cLocal data set to: %O", u.cs, bd);
        } else {
            dd = await JSON.parse(ldd);
        };
        if (!lud) {
            console.log("%cNo local user data present", u.cs);//assign new user data to
            const nud = await u.fu(k);
            ud = nud;
            u.sv('local_user', JSON.stringify(nud))
        } else {
            var jlud = await JSON.parse(lud);
            if (Math.floor((jlud.timestamp * 1000) - 86400) <= Date.now()) {
                const nud = await u.fu(k);
                ud = nud;
                u.sv('local_user', JSON.stringify(nud));
            } else {
                console.log("%cLocal user data present and valid", u.cs);
                ud = { ...jlud };
            };
        };
        if (!lsd && ud.married.spouse_id) {
            console.log("%cHas spouse but no data", u.cs);
            const nsd = await u.fs(k, ud.married.spouse_id);
            sd = nsd;
            u.sv('local_spouse', JSON.stringify(nsd));
        } else {
            var jlsd = await JSON.parse(lsd);
            if (Math.floor((jlsd.timestamp * 1000) - 86400) <= Date.now()) {
                const nsd = await u.fs(k, ud.married.spouse_id);
                sd = nsd;
                u.sv('local_spouse', JSON.stringify(nsd));
            } else {
                console.log("%cLocal spouse data present and valid", u.cs);
                sd = { ...jlsd };
            };
        };
        jd = {};
        ud.display.forEach(i => {
            //console.log({...dd[i.name]})
            jd[i.name] = { ...i, ...dd[i.name] };
            jd[i.name].my_quantity = i.quantity;
            jd[i.name].spouse_quantity = 0;
        });
        if (sd) {
            sd.display.forEach(i => {
                if (jd[i.name]) {
                    jd[i.name] = { ...jd[i.name], spouse_quantity: i.quantity, quantity: jd[i.name].quantity += i.quantity };

                } else {
                    jd[i.name] = { ...i, spouse_quantity: i.quantity, my_quantity: 0 };
                }
            })
        }
        // create filter function

        function ff() {
            console.log("%cFilters: %o", u.cs, fl); // CHECK STATE
            console.log("%cJoined: %o", u.cs, jd); // CHECK STATE

            return jd
        }
        //let lai = u.$("#skip-to-content");//location abroad indicator
        //if(!lai){l("Not abroad")};//change to do logic


        console.log("%cData: %o", u.cs, dd); // CHECK STATE
        console.log("%cUser: %o", u.cs, ud); // CHECK STATE
        console.log("%cSpouse: %o", u.cs, sd); // CHECK STATE
        console.log("%cJoined: %o", u.cs, jd); // CHECK STATE
        console.log("%cFiltered: %o", u.cs, ff()); // CHECK STATE

        let tat = u.$("div.wrapper")//travel agent target
        const b1 = cr_hr0();
        tat.insertAdjacentElement('afterend', b1);
        const dl = cr_dl(ff());//displaylist
        //tat.insertAdjacentElement('afterend', dl);// makes sure display appears after filter
        const fdl = cr_fl();
        tat.insertAdjacentElement('afterend', fdl);

        function rerenderList() {
            console.log("%cNeed list render ", u.cs);
            u.$('#itemdisplay').innerHTML = cr_dl(ff());
        };
    } else {
        u.l("%cKey absent", u.cs);
        let tat = u.$("div.wrapper")//travel agent target
        if (tat) { //only if in travel agent
            const hr0 = cr_hr0();
            tat.insertAdjacentElement('afterend', hr0);
            const akf = cr_akf();
            tat.insertAdjacentElement('afterend', akf);
        }
    }
})();