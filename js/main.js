
document.querySelectorAll('.navbar-nav .nav-link').forEach((link)=>link.addEventListener('click',()=>{const menu=document.querySelector('.navbar-collapse.show');if(menu&&window.bootstrap)bootstrap.Collapse.getOrCreateInstance(menu).hide();}));
document.querySelectorAll('.search-form').forEach((form)=>form.addEventListener('submit',(event)=>{event.preventDefault();const input=form.querySelector('input[type="search"]');const query=input?.value.trim()||'';window.location.href=query?`products.html?q=${encodeURIComponent(query)}`:'products.html';}));
