if(new URL(location.href).searchParams.has("snapshot"))location.hash="share";window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0)});render();
