function customrender(reactelement,cont){
    const dom=document.createElement(reactelement.type);
    dom.innerHTML=reactelement.children;
    dom.setAttribute('href',reactelement.props.href);
    dom.setAttribute("target",reactelement.props.target);
    
    cont.appendChild(dom);
}

const reactelement={
    type:"a",
    props:{
        href:"https://google.com",
        target:'_blank'
    },
    children:'click me to visit google'
}

const main=document.getElementById("root");

customrender(reactelement,main);