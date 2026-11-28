const blogData = [
  /* ===================== JANUARY 2026 ===================== */
  {
    tag:'stats', tagClass:'tag-regex', date:'2026-01-15',
    es:{
      title:'El Estado de Linux en 2026: Estadísticas y Tendencias',
      excerpt:'Linux ya no es solo para servidores. Repasamos su adopción real en servidores, escritorios, móviles y supercomputadoras, con datos de fuentes verificables.',
      content:`
<p><strong>Linux</strong> ya no es "el sistema operativo de los servidores": es la base invisible sobre la que se construye gran parte de internet, el móvil y la nube. En este primer artículo del año repasamos dónde está Linux hoy, con datos que puedes verificar tú mismo.</p>

<h2>1. Servidores: el reinado de Linux</h2>
<p>Según <a href="https://w3techs.com/technologies/details/os-linux" target="_blank" rel="noopener">W3Techs</a>, Linux está detrás de aproximadamente el <strong>96% de los servidores web</strong> del millón de sitios más visitados. Distribuciones como Ubuntu, Debian, CentOS/RHEL y AlmaLinux dominan el hosting y la nube pública (AWS, Google Cloud y Azure ofrecen decenas de imágenes Linux oficiales).</p>

<h2>2. Supercomputadoras: 100% Linux</h2>
<p>La lista <a href="https://www.top500.org/statistics/overtime/" target="_blank" rel="noopener">TOP500</a>, que mide las 500 supercomputadoras más potentes del planeta, lleva años mostrando un dato rotundo: <strong>todas</strong> ejecutan Linux. De no haber sido por Linux, cada fabricante usaría su propio UNIX propietario y la portabilidad sería un infierno.</p>

<h2>3. Móviles: Linux en tu bolsillo</h2>
<p>Android usa el núcleo Linux. <a href="https://gs.statcounter.com/os-market-share/mobile/worldwide" target="_blank" rel="noopener">StatCounter</a> sitúa Android en torno al <strong>70% del mercado móvil mundial</strong>. Cada vez que desbloqueas tu teléfono, hay un núcleo Linux trabajando debajo.</p>

<div class="art-chart">
  <div class="bar-row"><span class="bar-label">Servidores web</span><div class="bar-track"><div class="bar-fill" style="width:96%;background:#e09f3e"></div></div><span class="bar-val">96%</span></div>
  <div class="bar-row"><span class="bar-label">Supercomputadoras</span><div class="bar-track"><div class="bar-fill" style="width:100%;background:#e06c60"></div></div><span class="bar-val">100%</span></div>
  <div class="bar-row"><span class="bar-label">Móviles (Android)</span><div class="bar-track"><div class="bar-fill" style="width:70%;background:#3ec9a7"></div></div><span class="bar-val">70%</span></div>
  <div class="bar-row"><span class="bar-label">Escritorio</span><div class="bar-track"><div class="bar-fill" style="width:4%;background:#8cb369"></div></div><span class="bar-val">~4%</span></div>
  <div class="bar-row"><span class="bar-label">Nube pública</span><div class="bar-track"><div class="bar-fill" style="width:90%;background:#d4915e"></div></div><span class="bar-val">90%</span></div>
</div>

<h2>4. Escritorio: creciendo, despacio</h2>
<p>El escritorio sigue siendo el reto pendiente. StatCounter sitúa a Linux en torno al <strong>4%</strong> de escritorios a nivel mundial, pero crece año tras año, impulsado por Steam Deck (que usa SteamOS basado en Arch), la mejora de Wayland y herramientas como Proton para jugar.</p>

<h2>5. Desarrolladores: el favorito</h2>
<p>La <a href="https://survey.stackoverflow.co/" target="_blank" rel="noopener">Stack Overflow Developer Survey</a> muestra año tras año que Linux es uno de los sistemas operativos más amados por quienes programan. El <a href="https://github.blog/news-insights/octoverse/" target="_blank" rel="noopener">Octoverse de GitHub</a> confirma que la mayoría del código open source se escribe y prueba sobre Linux.</p>

<blockquote>Conclusión: aunque no lo veas en el escritorio, Linux ya es el sistema operativo más usado del mundo en servidores, móviles y supercomputadoras. Tu vida digital depende de él, aunque no lo sepas.</blockquote>

<p>Fuentes: <a href="https://w3techs.com/" target="_blank" rel="noopener">W3Techs</a>, <a href="https://www.top500.org/" target="_blank" rel="noopener">TOP500</a>, <a href="https://gs.statcounter.com/" target="_blank" rel="noopener">StatCounter</a>, <a href="https://survey.stackoverflow.co/" target="_blank" rel="noopener">Stack Overflow Survey</a>, <a href="https://www.linuxfoundation.org/" target="_blank" rel="noopener">The Linux Foundation</a>.</p>`
    },
    en:{
      title:'The State of Linux in 2026: Stats and Trends',
      excerpt:'Linux is no longer just for servers. We review its real adoption across servers, desktops, mobile, and supercomputers, with verifiable data.',
      content:`
<p><strong>Linux</strong> is no longer "the server OS": it is the invisible foundation beneath much of the internet, mobile, and the cloud. In this first article of the year, we review where Linux stands today, with data you can verify yourself.</p>

<h2>1. Servers: Linux's reign</h2>
<p>According to <a href="https://w3techs.com/technologies/details/os-linux" target="_blank" rel="noopener">W3Techs</a>, Linux powers roughly <strong>96% of web servers</strong> among the top million sites. Distributions like Ubuntu, Debian, CentOS/RHEL, and AlmaLinux dominate hosting and public cloud (AWS, Google Cloud, and Azure offer dozens of official Linux images).</p>

<h2>2. Supercomputers: 100% Linux</h2>
<p>The <a href="https://www.top500.org/statistics/overtime/" target="_blank" rel="noopener">TOP500</a> list, which tracks the 500 most powerful supercomputers, for years has shown a blunt fact: <strong>all of them</strong> run Linux. Without Linux, every vendor would ship its own proprietary UNIX and portability would be a nightmare.</p>

<h2>3. Mobile: Linux in your pocket</h2>
<p>Android uses the Linux kernel. <a href="https://gs.statcounter.com/os-market-share/mobile/worldwide" target="_blank" rel="noopener">StatCounter</a> places Android at around <strong>70% of the global mobile market</strong>. Every time you unlock your phone, a Linux kernel is working underneath.</p>

<div class="art-chart">
  <div class="bar-row"><span class="bar-label">Web servers</span><div class="bar-track"><div class="bar-fill" style="width:96%;background:#e09f3e"></div></div><span class="bar-val">96%</span></div>
  <div class="bar-row"><span class="bar-label">Supercomputers</span><div class="bar-track"><div class="bar-fill" style="width:100%;background:#e06c60"></div></div><span class="bar-val">100%</span></div>
  <div class="bar-row"><span class="bar-label">Mobile (Android)</span><div class="bar-track"><div class="bar-fill" style="width:70%;background:#3ec9a7"></div></div><span class="bar-val">70%</span></div>
  <div class="bar-row"><span class="bar-label">Desktop</span><div class="bar-track"><div class="bar-fill" style="width:4%;background:#8cb369"></div></div><span class="bar-val">~4%</span></div>
  <div class="bar-row"><span class="bar-label">Public cloud</span><div class="bar-track"><div class="bar-fill" style="width:90%;background:#d4915e"></div></div><span class="bar-val">90%</span></div>
</div>

<h2>4. Desktop: growing, slowly</h2>
<p>The desktop remains the pending challenge. StatCounter places Linux around <strong>4%</strong> of desktops worldwide, but it grows year after year, boosted by the Steam Deck (running SteamOS based on Arch), the maturity of Wayland, and tools like Proton for gaming.</p>

<h2>5. Developers: the favorite</h2>
<p>The <a href="https://survey.stackoverflow.co/" target="_blank" rel="noopener">Stack Overflow Developer Survey</a> shows year after year that Linux is one of the most loved operating systems by developers. GitHub's <a href="https://github.blog/news-insights/octoverse/" target="_blank" rel="noopener">Octoverse</a> confirms that most open source code is written and tested on Linux.</p>

<blockquote>Conclusion: even if you don't see it on the desktop, Linux is already the most used operating system in the world across servers, mobile, and supercomputers. Your digital life depends on it, even if you don't know it.</blockquote>

<p>Sources: <a href="https://w3techs.com/" target="_blank" rel="noopener">W3Techs</a>, <a href="https://www.top500.org/" target="_blank" rel="noopener">TOP500</a>, <a href="https://gs.statcounter.com/" target="_blank" rel="noopener">StatCounter</a>, <a href="https://survey.stackoverflow.co/" target="_blank" rel="noopener">Stack Overflow Survey</a>, <a href="https://www.linuxfoundation.org/" target="_blank" rel="noopener">The Linux Foundation</a>.</p>`
    }
  },

  /* ===================== FEBRUARY 2026 ===================== */
  {
    tag:'systemd', tagClass:'tag-systemd', date:'2026-02-12',
    es:{
      title:'systemd: El Gestor que Cambió Linux Para Siempre',
      excerpt:'De la controversia de los "init wars" a ser el estándar de facto. Historia, componentes y por qué systemd es hoy el corazón de casi toda distro Linux.',
      content:`
<p>Si enciendes una máquina Linux moderna, lo primero que arranca el núcleo es <strong>systemd</strong>. Es el "PID 1", el proceso del que cuelgan todos los demás. Pero no siempre fue así: durante décadas, esta tarea la cumplía SysV init, un sistema basado en scripts de shell con runlevels.</p>

<h2>¿Qué reemplazó systemd?</h2>
<p>Antes de systemd, <strong>SysV init</strong> arrancaba los servicios en secuencia ejecutando scripts en <code>/etc/init.d/</code>. Era lento (cada servicio era un script de shell), no gestionaba dependencias bien y paralelizar el arranque era casi imposible. Upstart (de Ubuntu) intentó modernizarlo, pero perdió la batalla.</p>

<h2>Origen y autor</h2>
<p>systemd fue presentado en 2010 por <strong>Lennart Poettering</strong> y Kay Sievers (Red Hat). Su objetivo: arrancar el sistema en paralelo, gestionar dependencias entre servicios y unificar la gestión de logs, red y dispositivos. Puedes leer el anuncio original en el <a href="http://0pointer.de/blog/" target="_blank" rel="noopener">blog de Poettering</a> y el código en <a href="https://github.com/systemd/systemd" target="_blank" rel="noopener">github.com/systemd/systemd</a>.</p>

<h2>La controversia: los "init wars"</h2>
<p>systemd fue (y sigue siendo) polarizante. Críticos argumentaban que violaba la filosofía UNIX de "hacer una sola cosa bien", al absorber logging, red, login y resolución DNS. El debate fue tan intenso que <a href="https://wiki.debian.org/Debate/initsystem/systemd" target="_blank" rel="noopener">Debian realizó una votación formal</a> en 2014 sobre qué init adoptar. Ganó systemd. LWN cubrió el debate en profundidad: <a href="https://lwn.net/" target="_blank" rel="noopener">lwn.net</a>.</p>

<h2>Adopción: hoy es el estándar</h2>
<div class="art-chart">
  <div class="bar-row"><span class="bar-label">Fedora</span><div class="bar-track"><div class="bar-fill" style="width:100%;background:#e09f3e"></div></div><span class="bar-val">2011</span></div>
  <div class="bar-row"><span class="bar-label">RHEL / CentOS</span><div class="bar-track"><div class="bar-fill" style="width:90%;background:#e06c60"></div></div><span class="bar-val">2014</span></div>
  <div class="bar-row"><span class="bar-label">Debian</span><div class="bar-track"><div class="bar-fill" style="width:80%;background:#d4915e"></div></div><span class="bar-val">2015</span></div>
  <div class="bar-row"><span class="bar-label">Ubuntu</span><div class="bar-track"><div class="bar-fill" style="width:75%;background:#3ec9a7"></div></div><span class="bar-val">2015</span></div>
  <div class="bar-row"><span class="bar-label">Arch</span><div class="bar-track"><div class="bar-fill" style="width:70%;background:#8cb369"></div></div><span class="bar-val">2012</span></div>
</div>

<h2>Componentes de systemd</h2>
<p>systemd no es solo init: es una suite. Algunos componentes clave:</p>
<ul>
  <li><strong>journald</strong> - registro de logs estructurados (reemplaza a syslog en muchas distros).</li>
  <li><strong>networkd</strong> - configuración de red.</li>
  <li><strong>resolved</strong> - resolución DNS.</li>
  <li><strong>logind</strong> - gestión de sesiones de usuario.</li>
  <li><strong>timers</strong> - alternativa moderna a cron.</li>
</ul>

<h2>Comandos esenciales</h2>
<pre><code># Ver el estado de un servicio
systemctl status nginx

# Arrancar / detener / reiniciar
sudo systemctl start nginx
sudo systemctl stop nginx
sudo systemctl restart nginx

# Habilitar al arranque
sudo systemctl enable nginx

# Ver los últimos logs del sistema
journalctl -xe

# Logs de un servicio concreto
journalctl -u nginx -f</code></pre>

<p>Más información en la <a href="https://www.freedesktop.org/wiki/Software/systemd/" target="_blank" rel="noopener">wiki oficial de systemd</a> y en las páginas del manual (<code>man systemctl</code>).</p>

<blockquote>Te guste o no, systemd llegó para quedarse. Entenderlo es entender cómo arranca un Linux moderno.</blockquote>`
    },
    en:{
      title:'systemd: The Manager That Changed Linux Forever',
      excerpt:'From the "init wars" controversy to becoming the de facto standard. History, components, and why systemd is today the heart of almost every Linux distro.',
      content:`
<p>If you boot a modern Linux machine, the first thing the kernel starts is <strong>systemd</strong>. It is "PID 1", the process from which all others hang. But it wasn't always this way: for decades, that role belonged to SysV init, a system based on shell scripts and runlevels.</p>

<h2>What did systemd replace?</h2>
<p>Before systemd, <strong>SysV init</strong> started services sequentially by running scripts in <code>/etc/init.d/</code>. It was slow (each service was a shell script), handled dependencies poorly, and parallelizing boot was nearly impossible. Upstart (from Ubuntu) tried to modernize it, but lost the battle.</p>

<h2>Origin and author</h2>
<p>systemd was introduced in 2010 by <strong>Lennart Poettering</strong> and Kay Sievers (Red Hat). Its goal: boot the system in parallel, manage dependencies between services, and unify the management of logs, network, and devices. You can read the original announcement on <a href="http://0pointer.de/blog/" target="_blank" rel="noopener">Poettering's blog</a> and the code at <a href="https://github.com/systemd/systemd" target="_blank" rel="noopener">github.com/systemd/systemd</a>.</p>

<h2>The controversy: the "init wars"</h2>
<p>systemd was (and remains) polarizing. Critics argued it violated the UNIX philosophy of "do one thing well", by absorbing logging, networking, login, and DNS resolution. The debate was so intense that <a href="https://wiki.debian.org/Debate/initsystem/systemd" target="_blank" rel="noopener">Debian held a formal vote</a> in 2014 on which init to adopt. systemd won. LWN covered the debate in depth: <a href="https://lwn.net/" target="_blank" rel="noopener">lwn.net</a>.</p>

<h2>Adoption: now the standard</h2>
<div class="art-chart">
  <div class="bar-row"><span class="bar-label">Fedora</span><div class="bar-track"><div class="bar-fill" style="width:100%;background:#e09f3e"></div></div><span class="bar-val">2011</span></div>
  <div class="bar-row"><span class="bar-label">RHEL / CentOS</span><div class="bar-track"><div class="bar-fill" style="width:90%;background:#e06c60"></div></div><span class="bar-val">2014</span></div>
  <div class="bar-row"><span class="bar-label">Debian</span><div class="bar-track"><div class="bar-fill" style="width:80%;background:#d4915e"></div></div><span class="bar-val">2015</span></div>
  <div class="bar-row"><span class="bar-label">Ubuntu</span><div class="bar-track"><div class="bar-fill" style="width:75%;background:#3ec9a7"></div></div><span class="bar-val">2015</span></div>
  <div class="bar-row"><span class="bar-label">Arch</span><div class="bar-track"><div class="bar-fill" style="width:70%;background:#8cb369"></div></div><span class="bar-val">2012</span></div>
</div>

<h2>systemd components</h2>
<p>systemd is not just init: it is a suite. Some key components:</p>
<ul>
  <li><strong>journald</strong> - structured log recording (replaces syslog in many distros).</li>
  <li><strong>networkd</strong> - network configuration.</li>
  <li><strong>resolved</strong> - DNS resolution.</li>
  <li><strong>logind</strong> - user session management.</li>
  <li><strong>timers</strong> - a modern alternative to cron.</li>
</ul>

<h2>Essential commands</h2>
<pre><code># Check service status
systemctl status nginx

# Start / stop / restart
sudo systemctl start nginx
sudo systemctl stop nginx
sudo systemctl restart nginx

# Enable on boot
sudo systemctl enable nginx

# Show recent system logs
journalctl -xe

# Logs for a specific service
journalctl -u nginx -f</code></pre>

<p>More info in the <a href="https://www.freedesktop.org/wiki/Software/systemd/" target="_blank" rel="noopener">official systemd wiki</a> and the manual pages (<code>man systemctl</code>).</p>

<blockquote>Like it or not, systemd is here to stay. Understanding it is understanding how a modern Linux boots.</blockquote>`
    }
  },

  /* ===================== MARCH 2026 ===================== */
  {
    tag:'filesystem', tagClass:'tag-filesystem', date:'2026-03-18',
    es:{
      title:'Btrfs, ZFS y ext4: Comparativa de Sistemas de Archivos Modernos',
      excerpt:'Snapshots, integridad de datos, copy-on-write y licencias. Analizamos los tres sistemas de archivos más relevantes de Linux y cuándo elegir cada uno.',
      content:`
<p>El sistema de archivos decide cómo se guardan, organizan y recuperan tus datos en el disco. En Linux hay muchas opciones, pero tres dominan la conversación: <strong>ext4</strong>, <strong>Btrfs</strong> y <strong>ZFS</strong>. Veamos qué ofrece cada uno.</p>

<h2>ext4: el caballo de batalla</h2>
<p><strong>ext4</strong> es el sucesor de ext3, maduro y estable desde 2008. Es el sistema de archivos por defecto en la mayoría de distribuciones. Es rápido, robusto y soporta volúmenes enormes (hasta 1 exabyte). La documentación oficial está en <a href="https://www.kernel.org/doc/html/latest/filesystems/ext4/" target="_blank" rel="noopener">kernel.org</a>.</p>
<p>Su debilidad: <strong>no tiene snapshots nativos ni integridad de datos integrada</strong>. Si necesitas esas funciones, toca mirar Btrfs o ZFS.</p>

<h2>Btrfs: el moderno del núcleo</h2>
<p><strong>Btrfs</strong> (B-tree FS) fue añadido al núcleo Linux en 2009. Ofrece <strong>copy-on-write (CoW)</strong>, snapshots instantáneos, subvolúmenes, compresión transparente y checksums de datos. Facebook (Meta) lo usa masivamente en producción. La wiki oficial es <a href="https://btrfs.wiki.kernel.org/" target="_blank" rel="noopener">btrfs.wiki.kernel.org</a>.</p>
<p>Su ventaja: todo es nativo del núcleo, sin módulos externos. Su desventaja: algunas funciones avanzadas (como RAID 5/6) aún se consideran inestables.</p>

<h2>ZFS: el titán de la integridad</h2>
<p><strong>ZFS</strong> nació en Sun Microsystems (2005) y es famoso por su integridad de datos: cada bloque tiene un checksum y se auto-repara. Ofrece snapshots, envío incremental y pools de almacenamiento. La documentación está en <a href="https://openzfs.github.io/openzfs-docs/" target="_blank" rel="noopener">openzfs.github.io</a>.</p>
<p>El problema: su licencia <strong>CDDL</strong> es incompatible con la <strong>GPL</strong> del núcleo Linux, por lo que ZFS no puede incluirse en el núcleo y debe cargarse como módulo externo (DKMS). Esto genera debate legal que <a href="https://lwn.net/" target="_blank" rel="noopener">LWN</a> ha cubierto en detalle.</p>

<h2>Comparativa rápida</h2>
<div class="art-chart">
  <div class="bar-row"><span class="bar-label">ext4: estabilidad</span><div class="bar-track"><div class="bar-fill" style="width:98%;background:#3ec9a7"></div></div><span class="bar-val">Alta</span></div>
  <div class="bar-row"><span class="bar-label">ext4: snapshots</span><div class="bar-track"><div class="bar-fill" style="width:0%;background:#3ec9a7"></div></div><span class="bar-val">No</span></div>
  <div class="bar-row"><span class="bar-label">Btrfs: snapshots</span><div class="bar-track"><div class="bar-fill" style="width:95%;background:#e09f3e"></div></div><span class="bar-val">Sí</span></div>
  <div class="bar-row"><span class="bar-label">ZFS: integridad</span><div class="bar-track"><div class="bar-fill" style="width:100%;background:#e06c60"></div></div><span class="bar-val">Máxima</span></div>
  <div class="bar-row"><span class="bar-label">ZFS: licencia</span><div class="bar-track"><div class="bar-fill" style="width:30%;background:#e06c60"></div></div><span class="bar-val">CDDL</span></div>
</div>

<h2>¿Cuál elegir?</h2>
<ul>
  <li><strong>ext4</strong> - para un escritorio o servidor sin necesidades especiales. Rápido y sin sorpresas.</li>
  <li><strong>Btrfs</strong> - si quieres snapshots y compresión nativa en el núcleo (Fedora lo usa por defecto).</li>
  <li><strong>ZFS</strong> - para NAS, servidores de almacenamiento y datos críticos donde la integridad lo es todo (TrueNAS se basa en él).</li>
</ul>

<pre><code># Crear un sistema de archivos ext4
sudo mkfs.ext4 /dev/sdb1

# Crear un subvolumen Btrfs
sudo btrfs subvolume create /mnt/data/snap

# Crear un pool ZFS
sudo zpool create tank /dev/sdb /dev/sdc</code></pre>

<p>Para benchmarks detallados, <a href="https://www.phoronix.com/" target="_blank" rel="noopener">Phoronix</a> publica comparativas periódicas entre sistemas de archivos.</p>

<blockquote>No hay un "mejor" sistema de archivos: hay el correcto para cada caso de uso.</blockquote>`
    },
    en:{
      title:'Btrfs, ZFS, and ext4: A Comparison of Modern File Systems',
      excerpt:'Snapshots, data integrity, copy-on-write, and licenses. We analyze the three most relevant Linux file systems and when to choose each.',
      content:`
<p>The file system decides how your data is stored, organized, and retrieved on disk. Linux has many options, but three dominate the conversation: <strong>ext4</strong>, <strong>Btrfs</strong>, and <strong>ZFS</strong>. Let's see what each offers.</p>

<h2>ext4: the workhorse</h2>
<p><strong>ext4</strong> is the successor to ext3, mature and stable since 2008. It's the default file system in most distributions. It's fast, robust, and supports enormous volumes (up to 1 exabyte). Official docs are at <a href="https://www.kernel.org/doc/html/latest/filesystems/ext4/" target="_blank" rel="noopener">kernel.org</a>.</p>
<p>Its weakness: <strong>no native snapshots or built-in data integrity</strong>. If you need those, look at Btrfs or ZFS.</p>

<h2>Btrfs: the modern in-kernel one</h2>
<p><strong>Btrfs</strong> (B-tree FS) was added to the Linux kernel in 2009. It offers <strong>copy-on-write (CoW)</strong>, instant snapshots, subvolumes, transparent compression, and data checksums. Facebook (Meta) uses it massively in production. The official wiki is <a href="https://btrfs.wiki.kernel.org/" target="_blank" rel="noopener">btrfs.wiki.kernel.org</a>.</p>
<p>Its advantage: everything is native to the kernel, no external modules. Its disadvantage: some advanced features (like RAID 5/6) are still considered unstable.</p>

<h2>ZFS: the integrity titan</h2>
<p><strong>ZFS</strong> was born at Sun Microsystems (2005) and is famous for its data integrity: every block has a checksum and self-heals. It offers snapshots, incremental send, and storage pools. Documentation is at <a href="https://openzfs.github.io/openzfs-docs/" target="_blank" rel="noopener">openzfs.github.io</a>.</p>
<p>The catch: its <strong>CDDL</strong> license is incompatible with the Linux kernel's <strong>GPL</strong>, so ZFS can't be included in the kernel and must be loaded as an external module (DKMS). This generates legal debate that <a href="https://lwn.net/" target="_blank" rel="noopener">LWN</a> has covered in detail.</p>

<h2>Quick comparison</h2>
<div class="art-chart">
  <div class="bar-row"><span class="bar-label">ext4: stability</span><div class="bar-track"><div class="bar-fill" style="width:98%;background:#3ec9a7"></div></div><span class="bar-val">High</span></div>
  <div class="bar-row"><span class="bar-label">ext4: snapshots</span><div class="bar-track"><div class="bar-fill" style="width:0%;background:#3ec9a7"></div></div><span class="bar-val">No</span></div>
  <div class="bar-row"><span class="bar-label">Btrfs: snapshots</span><div class="bar-track"><div class="bar-fill" style="width:95%;background:#e09f3e"></div></div><span class="bar-val">Yes</span></div>
  <div class="bar-row"><span class="bar-label">ZFS: integrity</span><div class="bar-track"><div class="bar-fill" style="width:100%;background:#e06c60"></div></div><span class="bar-val">Max</span></div>
  <div class="bar-row"><span class="bar-label">ZFS: license</span><div class="bar-track"><div class="bar-fill" style="width:30%;background:#e06c60"></div></div><span class="bar-val">CDDL</span></div>
</div>

<h2>Which to choose?</h2>
<ul>
  <li><strong>ext4</strong> - for a desktop or server with no special needs. Fast and predictable.</li>
  <li><strong>Btrfs</strong> - if you want snapshots and native compression in the kernel (Fedora uses it by default).</li>
  <li><strong>ZFS</strong> - for NAS, storage servers, and critical data where integrity is everything (TrueNAS is built on it).</li>
</ul>

<pre><code># Create an ext4 file system
sudo mkfs.ext4 /dev/sdb1

# Create a Btrfs subvolume
sudo btrfs subvolume create /mnt/data/snap

# Create a ZFS pool
sudo zpool create tank /dev/sdb /dev/sdc</code></pre>

<p>For detailed benchmarks, <a href="https://www.phoronix.com/" target="_blank" rel="noopener">Phoronix</a> publishes periodic comparisons between file systems.</p>

<blockquote>There's no "best" file system: there's the right one for each use case.</blockquote>`
    }
  },

  /* ===================== APRIL 2026 ===================== */
  {
    tag:'wayland', tagClass:'tag-wayland', date:'2026-04-15',
    es:{
      title:'Wayland: El Futuro del Escritorio Linux y Por Qué Reemplaza a X11',
      excerpt:'X11 cumplió 40 años. Wayland llega con mejor seguridad, menor complejidad y rendering moderno. Repasamos la transición que ya viven Fedora, Ubuntu y GNOME.',
      content:`
<p>Cada vez que mueves el ratón o abres una ventana en tu escritorio Linux, hay un "servidor gráfico" renderizando los píxeles. Durante décadas ese servidor fue <strong>X11</strong> (el X Window System). Hoy, <strong>Wayland</strong> lo está reemplazando.</p>

<h2>X11: cuatro décadas de historia</h2>
<p><strong>X11</strong> nació en 1984 en el MIT y su implementación de referencia, <strong>X.Org Server</strong>, se mantiene en <a href="https://www.x.org/" target="_blank" rel="noopener">x.org</a>. Fue revolucionario en su época: permitía ejecutar aplicaciones en una máquina y mostrarlas en otra por red. Pero acumuló décadas de código legacy: input, rendering, extensiones, redes y drivers todo mezclado.</p>

<h2>Wayland: arquitectura moderna</h2>
<p><strong>Wayland</strong> fue iniciado por Kristian Høgsberg en 2008. Su filosofía es radicalmente distinta: en lugar de un servidor monolítico, cada cliente compone sus propios buffers y un <em>compositor</em> los muestra. El protocolo es mínimo y se describe en <a href="https://wayland.freedesktop.org/" target="_blank" rel="noopener">wayland.freedesktop.org</a>.</p>
<p>Ventajas clave de Wayland:</p>
<ul>
  <li><strong>Seguridad</strong>: una aplicación no puede espiar el teclado o la pantalla de otra (en X11 sí era posible).</li>
  <li><strong>Menor latencia y tearing reducido</strong>: el compositor controla cada frame.</li>
  <li><strong>Menos código</strong>: ~80k líneas frente a más de 1 millón de X.Org.</li>
  <li><strong>HiDPI nativo</strong>: mejor escalado por pantalla.</li>
</ul>

<h2>Adopción: el escritorio ya es Wayland</h2>
<div class="art-chart">
  <div class="bar-row"><span class="bar-label">Fedora</span><div class="bar-track"><div class="bar-fill" style="width:100%;background:#e09f3e"></div></div><span class="bar-val">Por defecto</span></div>
  <div class="bar-row"><span class="bar-label">Ubuntu</span><div class="bar-track"><div class="bar-fill" style="width:95%;background:#e06c60"></div></div><span class="bar-val">Por defecto</span></div>
  <div class="bar-row"><span class="bar-label">GNOME</span><div class="bar-track"><div class="bar-fill" style="width:100%;background:#3ec9a7"></div></div><span class="bar-val">Por defecto</span></div>
  <div class="bar-row"><span class="bar-label">KDE Plasma</span><div class="bar-track"><div class="bar-fill" style="width:85%;background:#d4915e"></div></div><span class="bar-val">Por defecto</span></div>
  <div class="bar-row"><span class="bar-label">Arch</span><div class="bar-track"><div class="bar-fill" style="width:70%;background:#8cb369"></div></div><span class="bar-val">Opcional</span></div>
</div>

<p>Fedora fue la primera distro importante en usar Wayland por defecto (2016). Ubuntu lo siguió en 2021. <a href="https://wiki.gnome.org/Initiatives/Wayland" target="_blank" rel="noopener">GNOME</a> y <a href="https://community.kde.org/Plasma/Wayland" target="_blank" rel="noopener">KDE Plasma</a> apuestan fuerte por Wayland. El seguimiento de compatibilidad lo cubre <a href="https://www.phoronix.com/" target="_blank" rel="noopener">Phoronix</a>.</p>

<h2>¿Cómo saber si uso Wayland?</h2>
<pre><code># Variable de entorno
echo $XDG_SESSION_TYPE
# wayland  o  x11

# Comprobar el compositor activo
loginctl show-session $(loginctl | grep $USER | awk '{print $1}') -p Type</code></pre>

<h2>El problema de XWayland</h2>
<p>No todas las apps están portadas a Wayland. Para ellas existe <strong>XWayland</strong>, una capa de compatibilidad que ejecuta apps X11 dentro de una sesión Wayland. Funciona bien, pero pierde parte de las ventajas de seguridad. El objetivo a largo plazo es que cada vez más apps sean nativas Wayland.</p>

<blockquote>X11 cumplió 40 años de servicio. Wayland no es una moda: es la modernización que el escritorio Linux necesitaba.</blockquote>`
    },
    en:{
      title:'Wayland: The Future of the Linux Desktop and Why It Replaces X11',
      excerpt:'X11 turned 40. Wayland brings better security, less complexity, and modern rendering. We review the transition already underway in Fedora, Ubuntu, and GNOME.',
      content:`
<p>Every time you move your mouse or open a window on your Linux desktop, a "display server" is rendering the pixels. For decades that server was <strong>X11</strong> (the X Window System). Today, <strong>Wayland</strong> is replacing it.</p>

<h2>X11: four decades of history</h2>
<p><strong>X11</strong> was born in 1984 at MIT and its reference implementation, <strong>X.Org Server</strong>, is maintained at <a href="https://www.x.org/" target="_blank" rel="noopener">x.org</a>. It was revolutionary in its time: it let you run applications on one machine and display them on another over the network. But it accumulated decades of legacy code: input, rendering, extensions, networking, and drivers all mixed together.</p>

<h2>Wayland: modern architecture</h2>
<p><strong>Wayland</strong> was started by Kristian Høgsberg in 2008. Its philosophy is radically different: instead of a monolithic server, each client composes its own buffers and a <em>compositor</em> displays them. The protocol is minimal and described at <a href="https://wayland.freedesktop.org/" target="_blank" rel="noopener">wayland.freedesktop.org</a>.</p>
<p>Key Wayland advantages:</p>
<ul>
  <li><strong>Security</strong>: one app can't keylog or screenshot another (in X11 it was possible).</li>
  <li><strong>Lower latency and reduced tearing</strong>: the compositor controls every frame.</li>
  <li><strong>Less code</strong>: ~80k lines vs. over 1 million in X.Org.</li>
  <li><strong>Native HiDPI</strong>: better per-screen scaling.</li>
</ul>

<h2>Adoption: the desktop is already Wayland</h2>
<div class="art-chart">
  <div class="bar-row"><span class="bar-label">Fedora</span><div class="bar-track"><div class="bar-fill" style="width:100%;background:#e09f3e"></div></div><span class="bar-val">Default</span></div>
  <div class="bar-row"><span class="bar-label">Ubuntu</span><div class="bar-track"><div class="bar-fill" style="width:95%;background:#e06c60"></div></div><span class="bar-val">Default</span></div>
  <div class="bar-row"><span class="bar-label">GNOME</span><div class="bar-track"><div class="bar-fill" style="width:100%;background:#3ec9a7"></div></div><span class="bar-val">Default</span></div>
  <div class="bar-row"><span class="bar-label">KDE Plasma</span><div class="bar-track"><div class="bar-fill" style="width:85%;background:#d4915e"></div></div><span class="bar-val">Default</span></div>
  <div class="bar-row"><span class="bar-label">Arch</span><div class="bar-track"><div class="bar-fill" style="width:70%;background:#8cb369"></div></div><span class="bar-val">Optional</span></div>
</div>

<p>Fedora was the first major distro to use Wayland by default (2016). Ubuntu followed in 2021. <a href="https://wiki.gnome.org/Initiatives/Wayland" target="_blank" rel="noopener">GNOME</a> and <a href="https://community.kde.org/Plasma/Wayland" target="_blank" rel="noopener">KDE Plasma</a> bet heavily on Wayland. Compatibility tracking is covered by <a href="https://www.phoronix.com/" target="_blank" rel="noopener">Phoronix</a>.</p>

<h2>How to know if you're on Wayland</h2>
<pre><code># Environment variable
echo $XDG_SESSION_TYPE
# wayland  or  x11

# Check the active compositor
loginctl show-session $(loginctl | grep $USER | awk '{print $1}') -p Type</code></pre>

<h2>The XWayland problem</h2>
<p>Not all apps are ported to Wayland. For them there's <strong>XWayland</strong>, a compatibility layer that runs X11 apps inside a Wayland session. It works well, but loses some of the security advantages. The long-term goal is for more apps to become native Wayland.</p>

<blockquote>X11 served for 40 years. Wayland is not a fad: it's the modernization the Linux desktop needed.</blockquote>`
    }
  },

  /* ===================== MAY 2026 ===================== */
  {
    tag:'containers', tagClass:'tag-containers', date:'2026-05-20',
    es:{
      title:'Docker, Podman y Contenedores: Cómo Linux Cambió el Despliegue',
      excerpt:'Namespaces, cgroups y la revolución de los contenedores. Por qué Docker arrasó, qué es Podman y cómo el estándar OCI unificó todo.',
      content:`
<p>Los <strong>contenedores</strong> transformaron cómo se despliega software: en lugar de "funciona en mi máquina", ahora se empaqueta la app con todas sus dependencias y se ejecuta igual en cualquier Linux. Pero la magia no es de Docker: son dos características del núcleo Linux.</p>

<h2>Las dos raíces: namespaces y cgroups</h2>
<p>Linux ofrece dos primitivas que hacen posibles los contenedores:</p>
<ul>
  <li><strong>namespaces</strong> - aíslan procesos: cada contenedor ve su propia red, PID, montajes y usuarios. Docs: <a href="https://man7.org/linux/man-pages/man7/namespaces.7.html" target="_blank" rel="noopener">man7 namespaces</a>.</li>
  <li><strong>cgroups</strong> - limitan y miden recursos: CPU, memoria, I/O por contenedor. Docs: <a href="https://www.kernel.org/doc/Documentation/cgroup-v2.txt" target="_blank" rel="noopener">cgroup v2 (kernel.org)</a>.</li>
</ul>
<p>Estas existen desde 2002 (namespaces) y 2007 (cgroups). Docker simplemente las empaquetó de forma usable.</p>

<h2>Docker: la revolución de 2013</h2>
<p><strong>Docker</strong> lanzó en 2013 una forma sencilla de empaquetar apps en imágenes portables. Su éxito fue enorme: <a href="https://www.docker.com/" target="_blank" rel="noopener">docker.com</a>. Docker popularizó el concepto y creó un ecosistema (Docker Hub, Dockerfile, docker-compose).</p>
<pre><code># Construir una imagen
docker build -t miapp:1.0 .

# Ejecutar un contenedor
docker run -d -p 8080:80 miapp:1.0

# Ver contenedores activos
docker ps</code></pre>

<h2>El estándar OCI</h2>
<p>Para evitar el lock-in con Docker, nació la <strong>Open Container Initiative (OCI)</strong>, que define estándares para imágenes y runtimes. Hoy cualquier herramienta compatible OCI puede construir o ejecutar imágenes. Más en <a href="https://opencontainers.org/" target="_blank" rel="noopener">opencontainers.org</a>.</p>

<h2>Podman: sin demonio, sin root</h2>
<p><strong>Podman</strong> (de Red Hat) es una alternativa a Docker <em>daemonless</em>: no requiere un servicio corriendo como root, lo que mejora la seguridad. Sus comandos son casi idénticos a los de Docker (<code>podman run</code>, <code>podman build</code>). Web: <a href="https://podman.io/" target="_blank" rel="noopener">podman.io</a>.</p>
<pre><code># Podman es compatible con la CLI de Docker
alias docker=podman

# Ejecutar sin root (rootless)
podman run -d -p 8080:80 nginx</code></pre>

<h2>Adopción: los contenedores dominan</h2>
<div class="art-chart">
  <div class="bar-row"><span class="bar-label">Producción</span><div class="bar-track"><div class="bar-fill" style="width:90%;background:#e09f3e"></div></div><span class="bar-val">90%</span></div>
  <div class="bar-row"><span class="bar-label">CI/CD</span><div class="bar-track"><div class="bar-fill" style="width:85%;background:#3ec9a7"></div></div><span class="bar-val">85%</span></div>
  <div class="bar-row"><span class="bar-label">Microservicios</span><div class="bar-track"><div class="bar-fill" style="width:78%;background:#e06c60"></div></div><span class="bar-val">78%</span></div>
  <div class="bar-row"><span class="bar-label">Desarrollo local</span><div class="bar-track"><div class="bar-fill" style="width:70%;background:#d4915e"></div></div><span class="bar-val">70%</span></div>
</div>
<p>Según las <a href="https://www.cncf.io/reports/" target="_blank" rel="noopener">encuestas de la CNCF</a>, más del 90% de las organizaciones usan contenedores en producción. Kubernetes (que orquesta contenedores) es el estándar de facto en la nube.</p>

<h2>Contenedor vs máquina virtual</h2>
<blockquote>Una VM virtualiza hardware completo (lenta, pesada, GBs). Un contenedor comparte el núcleo del host (rápido, ligero, MBs). Por eso los contenedores ganaron: arrancan en segundos y consumen una fracción de la memoria.</blockquote>

<p>El mérito real no es de Docker ni de Podman: es del núcleo Linux, que lleva 20 años construyendo las bases. Las herramientas solo lo hicieron accesible.</p>`
    },
    en:{
      title:'Docker, Podman, and Containers: How Linux Changed Deployment',
      excerpt:'Namespaces, cgroups, and the container revolution. Why Docker took off, what Podman is, and how the OCI standard unified everything.',
      content:`
<p><strong>Containers</strong> transformed how software is deployed: instead of "works on my machine", you now package the app with all its dependencies and it runs identically on any Linux. But the magic isn't Docker's: it's two Linux kernel features.</p>

<h2>The two roots: namespaces and cgroups</h2>
<p>Linux offers two primitives that make containers possible:</p>
<ul>
  <li><strong>namespaces</strong> - isolate processes: each container sees its own network, PID, mounts, and users. Docs: <a href="https://man7.org/linux/man-pages/man7/namespaces.7.html" target="_blank" rel="noopener">man7 namespaces</a>.</li>
  <li><strong>cgroups</strong> - limit and measure resources: CPU, memory, I/O per container. Docs: <a href="https://www.kernel.org/doc/Documentation/cgroup-v2.txt" target="_blank" rel="noopener">cgroup v2 (kernel.org)</a>.</li>
</ul>
<p>These have existed since 2002 (namespaces) and 2007 (cgroups). Docker just packaged them in a usable way.</p>

<h2>Docker: the 2013 revolution</h2>
<p>In 2013, <strong>Docker</strong> launched a simple way to package apps into portable images. Its success was huge: <a href="https://www.docker.com/" target="_blank" rel="noopener">docker.com</a>. Docker popularized the concept and built an ecosystem (Docker Hub, Dockerfile, docker-compose).</p>
<pre><code># Build an image
docker build -t myapp:1.0 .

# Run a container
docker run -d -p 8080:80 myapp:1.0

# See running containers
docker ps</code></pre>

<h2>The OCI standard</h2>
<p>To avoid lock-in with Docker, the <strong>Open Container Initiative (OCI)</strong> was created, defining standards for images and runtimes. Today any OCI-compatible tool can build or run images. More at <a href="https://opencontainers.org/" target="_blank" rel="noopener">opencontainers.org</a>.</p>

<h2>Podman: daemonless, rootless</h2>
<p><strong>Podman</strong> (from Red Hat) is a Docker alternative that is <em>daemonless</em>: it doesn't require a service running as root, which improves security. Its commands are nearly identical to Docker's (<code>podman run</code>, <code>podman build</code>). Web: <a href="https://podman.io/" target="_blank" rel="noopener">podman.io</a>.</p>
<pre><code># Podman is compatible with Docker's CLI
alias docker=podman

# Run rootless
podman run -d -p 8080:80 nginx</code></pre>

<h2>Adoption: containers dominate</h2>
<div class="art-chart">
  <div class="bar-row"><span class="bar-label">Production</span><div class="bar-track"><div class="bar-fill" style="width:90%;background:#e09f3e"></div></div><span class="bar-val">90%</span></div>
  <div class="bar-row"><span class="bar-label">CI/CD</span><div class="bar-track"><div class="bar-fill" style="width:85%;background:#3ec9a7"></div></div><span class="bar-val">85%</span></div>
  <div class="bar-row"><span class="bar-label">Microservices</span><div class="bar-track"><div class="bar-fill" style="width:78%;background:#e06c60"></div></div><span class="bar-val">78%</span></div>
  <div class="bar-row"><span class="bar-label">Local dev</span><div class="bar-track"><div class="bar-fill" style="width:70%;background:#d4915e"></div></div><span class="bar-val">70%</span></div>
</div>
<p>According to <a href="https://www.cncf.io/reports/" target="_blank" rel="noopener">CNCF surveys</a>, over 90% of organizations use containers in production. Kubernetes (which orchestrates containers) is the de facto standard in the cloud.</p>

<h2>Container vs virtual machine</h2>
<blockquote>A VM virtualizes complete hardware (slow, heavy, GBs). A container shares the host's kernel (fast, light, MBs). That's why containers won: they boot in seconds and consume a fraction of the memory.</blockquote>

<p>The real credit isn't Docker's or Podman's: it's the Linux kernel's, which has spent 20 years building the foundations. The tools just made it accessible.</p>`
    }
  },

  /* ===================== JUNE 2026 ===================== */
  {
    tag:'rust', tagClass:'tag-rust', date:'2026-06-10',
    es:{
      title:'La Terminal Moderna: Herramientas en Rust que Reemplazan los Clásicos',
      excerpt:'ripgrep, fd, bat, eza, zoxide y más. Por qué Rust se convirtió en el lenguaje favorito para reescribir las herramientas UNIX y qué ganas con cada una.',
      content:`
<p>Las herramientas clásicas de UNIX (<code>grep</code>, <code>find</code>, <code>cat</code>, <code>ls</code>) tienen décadas de servicio. Funcionan, pero fueron escritas en C en una época muy distinta. Últimamente, una ola de reescrituras en <strong>Rust</strong> está modernizando la terminal: más rápidas, más seguras y con mejores valores por defecto.</p>

<h2>¿Por qué Rust?</h2>
<p><a href="https://www.rust-lang.org/" target="_blank" rel="noopener">Rust</a> ofrece velocidad comparable a C sin sus problemas de memoria (sin buffer overflows ni use-after-free). Además, su gestor de paquetes (cargo) facilita distribuir binarios estáticos. No es casualidad que Rust haya sido el lenguaje más amado en la <a href="https://survey.stackoverflow.co/" target="_blank" rel="noopener">Stack Overflow Survey</a> durante muchos años seguidos.</p>

<h2>El mapeo clásico → moderno</h2>
<div class="art-chart">
  <div class="bar-row"><span class="bar-label">grep → ripgrep</span><div class="bar-track"><div class="bar-fill" style="width:95%;background:#e09f3e"></div></div><span class="bar-val">Más rápido</span></div>
  <div class="bar-row"><span class="bar-label">find → fd</span><div class="bar-track"><div class="bar-fill" style="width:90%;background:#3ec9a7"></div></div><span class="bar-val">Simple</span></div>
  <div class="bar-row"><span class="bar-label">cat → bat</span><div class="bar-track"><div class="bar-fill" style="width:88%;background:#e06c60"></div></div><span class="bar-val">Color</span></div>
  <div class="bar-row"><span class="bar-label">ls → eza</span><div class="bar-track"><div class="bar-fill" style="width:85%;background:#d4915e"></div></div><span class="bar-val">Iconos</span></div>
  <div class="bar-row"><span class="bar-label">cd → zoxide</span><div class="bar-track"><div class="bar-fill" style="width:92%;background:#8cb369"></div></div><span class="bar-val">Inteligente</span></div>
  <div class="bar-row"><span class="bar-label">du → dust</span><div class="bar-track"><div class="bar-fill" style="width:80%;background:#e09f3e"></div></div><span class="bar-val">Visual</span></div>
</div>

<h2>Las 12 herramientas destacadas</h2>
<ul>
  <li><strong><a href="https://github.com/BurntSushi/ripgrep" target="_blank" rel="noopener">ripgrep (rg)</a></strong> - reemplaza grep. Busca en paralelo y respeta .gitignore. Suele ser 5-10× más rápido.</li>
  <li><strong><a href="https://github.com/sharkdp/fd" target="_blank" rel="noopener">fd</a></strong> - reemplaza find. Sintaxis humana: <code>fd "\\.js$"</code> en vez de <code>find . -name "*.js"</code>.</li>
  <li><strong><a href="https://github.com/sharkdp/bat" target="_blank" rel="noopener">bat</a></strong> - reemplaza cat. Añade resaltado de sintaxis y números de línea.</li>
  <li><strong><a href="https://github.com/eza-community/eza" target="_blank" rel="noopener">eza</a></strong> - reemplaza ls. Colores, iconos, vista Git y tree integrados.</li>
  <li><strong><a href="https://github.com/starship/starship" target="_blank" rel="noopener">starship</a></strong> - prompt de shell multi-lenguaje que muestra rama Git, versión de Node, Python, etc.</li>
  <li><strong><a href="https://github.com/ajeetdsouza/zoxide" target="_blank" rel="noopener">zoxide</a></strong> - reemplaza cd. Aprende tus directorios frecuentes y saltas con <code>z proj</code>.</li>
  <li><strong><a href="https://github.com/dandavison/delta" target="_blank" rel="noopener">delta</a></strong> - embellece los diffs de Git con colores y side-by-side.</li>
  <li><strong><a href="https://github.com/jesseduffield/lazygit" target="_blank" rel="noopener">lazygit</a></strong> - interfaz TUI para Git (stage, commit, rebase sin memorizar).</li>
  <li><strong><a href="https://github.com/ClementTsang/bottom" target="_blank" rel="noopener">bottom (btm)</a></strong> - monitor de sistema moderno estilo htop con gráficos.</li>
  <li><strong><a href="https://github.com/bootandy/dust" target="_blank" rel="noopener">dust</a></strong> - reemplaza du, muestra el uso de disco como árbol visual.</li>
  <li><strong><a href="https://github.com/dalance/procs" target="_blank" rel="noopener">procs</a></strong> - reemplaza ps, con tablas en color y filtros potentes.</li>
  <li><strong><a href="https://github.com/junegunn/fzf" target="_blank" rel="noopener">fzf</a></strong> - buscador difuso universal (escrito en Go, no Rust, pero imprescindible).</li>
</ul>

<h2>Instalación rápida</h2>
<pre><code># Con cargo (gestor de Rust)
cargo install ripgrep fd-find bat eza

# Con apt (Ubuntu/Debian)
sudo apt install ripgrep fd-find bat

# Con pacman (Arch)
sudo pacman -S ripgrep fd bat eza zoxide</code></pre>

<h2>¿Vale la pena migrar?</h2>
<blockquote>No tienes que abandonar las clásicas: conviven perfectamente. Pero probar ripgrep una vez y ver cómo busca en miles de archivos en milisegundos cambia tu forma de trabajar.</blockquote>

<p>Si quieres ver proyectos reales que combinan los comandos clásicos para construir herramientas útiles, visita la sección de <a href="#" onclick="navigate('projects');return false;">Proyectos</a> de este sitio. La terminal moderna existe, y en parte está escrita en Rust.</p>`
    },
    en:{
      title:'The Modern Terminal: Rust Tools That Replace the Classics',
      excerpt:'ripgrep, fd, bat, eza, zoxide and more. Why Rust became the favorite language for rewriting UNIX tools and what you gain with each.',
      content:`
<p>The classic UNIX tools (<code>grep</code>, <code>find</code>, <code>cat</code>, <code>ls</code>) have decades of service. They work, but they were written in C in a very different era. Lately, a wave of <strong>Rust</strong> rewrites has been modernizing the terminal: faster, safer, and with better defaults.</p>

<h2>Why Rust?</h2>
<p><a href="https://www.rust-lang.org/" target="_blank" rel="noopener">Rust</a> offers C-like speed without its memory problems (no buffer overflows or use-after-free). Plus, its package manager (cargo) makes distributing static binaries easy. It's no coincidence Rust has been the most loved language in the <a href="https://survey.stackoverflow.co/" target="_blank" rel="noopener">Stack Overflow Survey</a> for many years running.</p>

<h2>The classic → modern mapping</h2>
<div class="art-chart">
  <div class="bar-row"><span class="bar-label">grep → ripgrep</span><div class="bar-track"><div class="bar-fill" style="width:95%;background:#e09f3e"></div></div><span class="bar-val">Faster</span></div>
  <div class="bar-row"><span class="bar-label">find → fd</span><div class="bar-track"><div class="bar-fill" style="width:90%;background:#3ec9a7"></div></div><span class="bar-val">Simple</span></div>
  <div class="bar-row"><span class="bar-label">cat → bat</span><div class="bar-track"><div class="bar-fill" style="width:88%;background:#e06c60"></div></div><span class="bar-val">Color</span></div>
  <div class="bar-row"><span class="bar-label">ls → eza</span><div class="bar-track"><div class="bar-fill" style="width:85%;background:#d4915e"></div></div><span class="bar-val">Icons</span></div>
  <div class="bar-row"><span class="bar-label">cd → zoxide</span><div class="bar-track"><div class="bar-fill" style="width:92%;background:#8cb369"></div></div><span class="bar-val">Smart</span></div>
  <div class="bar-row"><span class="bar-label">du → dust</span><div class="bar-track"><div class="bar-fill" style="width:80%;background:#e09f3e"></div></div><span class="bar-val">Visual</span></div>
</div>

<h2>The 12 standout tools</h2>
<ul>
  <li><strong><a href="https://github.com/BurntSushi/ripgrep" target="_blank" rel="noopener">ripgrep (rg)</a></strong> - replaces grep. Searches in parallel and respects .gitignore. Usually 5-10× faster.</li>
  <li><strong><a href="https://github.com/sharkdp/fd" target="_blank" rel="noopener">fd</a></strong> - replaces find. Human syntax: <code>fd "\\.js$"</code> instead of <code>find . -name "*.js"</code>.</li>
  <li><strong><a href="https://github.com/sharkdp/bat" target="_blank" rel="noopener">bat</a></strong> - replaces cat. Adds syntax highlighting and line numbers.</li>
  <li><strong><a href="https://github.com/eza-community/eza" target="_blank" rel="noopener">eza</a></strong> - replaces ls. Colors, icons, Git view, and built-in tree.</li>
  <li><strong><a href="https://github.com/starship/starship" target="_blank" rel="noopener">starship</a></strong> - multi-language shell prompt showing Git branch, Node/Python versions, etc.</li>
  <li><strong><a href="https://github.com/ajeetdsouza/zoxide" target="_blank" rel="noopener">zoxide</a></strong> - replaces cd. Learns your frequent dirs and you jump with <code>z proj</code>.</li>
  <li><strong><a href="https://github.com/dandavison/delta" target="_blank" rel="noopener">delta</a></strong> - beautifies Git diffs with colors and side-by-side.</li>
  <li><strong><a href="https://github.com/jesseduffield/lazygit" target="_blank" rel="noopener">lazygit</a></strong> - TUI for Git (stage, commit, rebase without memorizing).</li>
  <li><strong><a href="https://github.com/ClementTsang/bottom" target="_blank" rel="noopener">bottom (btm)</a></strong> - modern system monitor, htop-style with graphs.</li>
  <li><strong><a href="https://github.com/bootandy/dust" target="_blank" rel="noopener">dust</a></strong> - replaces du, shows disk usage as a visual tree.</li>
  <li><strong><a href="https://github.com/dalance/procs" target="_blank" rel="noopener">procs</a></strong> - replaces ps, with colored tables and powerful filters.</li>
  <li><strong><a href="https://github.com/junegunn/fzf" target="_blank" rel="noopener">fzf</a></strong> - universal fuzzy finder (written in Go, not Rust, but indispensable).</li>
</ul>

<h2>Quick install</h2>
<pre><code># With cargo (Rust's package manager)
cargo install ripgrep fd-find bat eza

# With apt (Ubuntu/Debian)
sudo apt install ripgrep fd-find bat

# With pacman (Arch)
sudo pacman -S ripgrep fd bat eza zoxide</code></pre>

<h2>Is it worth migrating?</h2>
<blockquote>You don't have to abandon the classics: they coexist perfectly. But trying ripgrep once and seeing it search thousands of files in milliseconds changes how you work.</blockquote>

<p>If you want to see real projects that combine the classic commands to build useful tools, visit the <a href="#" onclick="navigate('projects');return false;">Projects</a> section of this site. The modern terminal exists, and it's partly written in Rust.</p>`
    }
  },

/* ===================== JULY 2026 ===================== */
{
    tag:'pipes', tagClass:'tag-pipes', date:'2026-07-31',
    es:{
      title:'La Filosofía Unix: Pipes, Redirección y el Arte de Componer Comandos',
      excerpt:'El operador | es la idea más poderosa de la terminal. Aprende cómo pipes, redirección y composición convierten comandos simples en herramientas complejas — con ejemplos reales que combinan grep, awk, sort, find y más.',
      content:`
<p>Cada comando de Linux hace una sola cosa y la hace bien. <code>ls</code> lista. <code>grep</code> busca. <code>sort</code> ordena. La magia no está en ningún comando aislado, sino en cómo los <strong>conectas</strong>. El operador <code>|</code> —el pipe— toma la salida de un comando y la alimenta como entrada del siguiente. Es la idea más poderosa de la terminal.</p>

<h2>Los operadores que conectan todo</h2>
<div class="art-chart">
  <div class="bar-row"><span class="bar-label">| pipe</span><div class="bar-track"><div class="bar-fill" style="width:98%;background:#e09f3e"></div></div><span class="bar-val">Conecta</span></div>
  <div class="bar-row"><span class="bar-label">&gt; redirige</span><div class="bar-track"><div class="bar-fill" style="width:85%;background:#3ec9a7"></div></div><span class="bar-val">Guarda</span></div>
  <div class="bar-row"><span class="bar-label">&gt;&gt; añade</span><div class="bar-track"><div class="bar-fill" style="width:75%;background:#d4915e"></div></div><span class="bar-val">Acumula</span></div>
  <div class="bar-row"><span class="bar-label">&lt; inyecta</span><div class="bar-track"><div class="bar-fill" style="width:70%;background:#e06c60"></div></div><span class="bar-val">Lee</span></div>
</div>

<h2>Pipes: una cinta transportadora entre programas</h2>
<p>Un pipe pasa la salida estándar (<code>stdout</code>) de un comando a la entrada estándar (<code>stdin</code>) del siguiente. Nadie imprime nada en pantalla; los datos fluyen de un proceso a otro.</p>

<pre><code># Top 10 IPs que más fallan contraseñas en el log
grep "Failed password" /var/log/auth.log | awk '{print $NF}' | sort | uniq -c | sort -rn | head</code></pre>

<p>Esa línea hace cinco cosas: filtra, extrae el último campo, ordena, cuenta duplicados y muestra el top. Ningún programa por separado sabría hacer todo eso, pero seis comandos simples encadenados lo resuelven en una línea.</p>

<h2>Redirección: guardar y leer archivos</h2>
<ul>
  <li><strong><code>&gt;</code></strong> — guarda la salida en un archivo (sobrescribe si existe).</li>
  <li><strong><code>&gt;&gt;</code></strong> — añade al final del archivo sin borrar lo anterior.</li>
  <li><strong><code>&lt;</code></strong> — alimenta un comando con el contenido de un archivo.</li>
  <li><strong><code>2&gt;</code></strong> — redirige solo los errores (<code>stderr</code>).</li>
</ul>

<pre><code># Guarda el top 10 de procesos por memoria
ps aux --sort=-%mem | head -10 &gt; top_mem.txt

# Añade la fecha al final del log
date &gt;&gt; registro.log

# Cuenta líneas de un archivo sin abrirlo en pantalla
wc -l &lt; /var/mail/usuario

# Descarta los errores de un find ruidoso
find / -name "*.conf" 2&gt; /dev/null</code></pre>

<h2>El truco de /dev/null</h2>
<p><code>/dev/null</code> es un agujero negro: lo que escribas en él desaparece. Redirigir ahí <code>stderr</code> silencia los errores; redirigir <code>stdout</code> descarta la salida normal. Esencial para scripts limpios que no escupen ruido por la terminal.</p>

<h2>tee: ver y guardar a la vez</h2>
<p><code>tee</code> divide la salida: la imprime en pantalla y la guarda en un archivo simultáneamente. Útil cuando quieres monitorear un proceso mientras lo registras.</p>

<pre><code># Compila, redirige errores a la salida y guardas todo en log
make build 2&gt;&amp;1 | tee errores.log</code></pre>

<h2>Composición real: seis comandos, una respuesta</h2>
<p>¿Qué archivos <code>.js</code> de tu proyecto tienen más comentarios "TODO" y cuántos? Una sola línea:</p>

<pre><code>find . -name "*.js" -type f -exec grep -Hc "TODO" {} + | sort -t: -k2 -rn | head -20</code></pre>

<p>Encadenaste <code>find</code>, <code>grep</code> y <code>sort</code> para responder una pregunta compleja. Esto es la <strong>filosofía Unix</strong>: herramientas pequeñas que componen.</p>

<blockquote>"Escribe programas que hagan una sola cosa y la hagan bien. Escribe programas para trabajar juntos." — Doug McIlroy, inventor del pipe</blockquote>

<p>Cada comando de la sección de <a href="#" onclick="navigate('commands');return false;">Comandos</a> está diseñado para conectarse con los demás. La terminal no es una colección de herramientas aisladas: es un lenguaje de composición. Aprender un comando nuevo no suma una habilidad — <strong>multiplica</strong> las que ya tienes.</p>`
    },
    en:{
      title:'The Unix Philosophy: Pipes, Redirection, and the Art of Composing Commands',
      excerpt:'The | operator is the most powerful idea in the terminal. Learn how pipes, redirection, and composition turn simple commands into complex tools — with real examples combining grep, awk, sort, find and more.',
      content:`
<p>Every Linux command does one thing and does it well. <code>ls</code> lists. <code>grep</code> searches. <code>sort</code> sorts. The magic isn't in any single command, but in how you <strong>connect</strong> them. The <code>|</code> operator —the pipe— takes one command's output and feeds it as the next command's input. It's the most powerful idea in the terminal.</p>

<h2>The operators that connect everything</h2>
<div class="art-chart">
  <div class="bar-row"><span class="bar-label">| pipe</span><div class="bar-track"><div class="bar-fill" style="width:98%;background:#e09f3e"></div></div><span class="bar-val">Connect</span></div>
  <div class="bar-row"><span class="bar-label">&gt; redirect</span><div class="bar-track"><div class="bar-fill" style="width:85%;background:#3ec9a7"></div></div><span class="bar-val">Save</span></div>
  <div class="bar-row"><span class="bar-label">&gt;&gt; append</span><div class="bar-track"><div class="bar-fill" style="width:75%;background:#d4915e"></div></div><span class="bar-val">Accumulate</span></div>
  <div class="bar-row"><span class="bar-label">&lt; inject</span><div class="bar-track"><div class="bar-fill" style="width:70%;background:#e06c60"></div></div><span class="bar-val">Read</span></div>
</div>

<h2>Pipes: a conveyor belt between programs</h2>
<p>A pipe passes the standard output (<code>stdout</code>) of one command to the standard input (<code>stdin</code>) of the next. Nothing prints to the screen; data flows from one process to another.</p>

<pre><code># Top 10 IPs with the most failed passwords in the log
grep "Failed password" /var/log/auth.log | awk '{print $NF}' | sort | uniq -c | sort -rn | head</code></pre>

<p>That line does five things: filters, extracts the last field, sorts, counts duplicates, and shows the top. No single program could do all of that, but six simple commands chained together solve it in one line.</p>

<h2>Redirection: saving and reading files</h2>
<ul>
  <li><strong><code>&gt;</code></strong> — saves output to a file (overwrites if it exists).</li>
  <li><strong><code>&gt;&gt;</code></strong> — appends to the end without deleting.</li>
  <li><strong><code>&lt;</code></strong> — feeds a command the contents of a file.</li>
  <li><strong><code>2&gt;</code></strong> — redirects only errors (<code>stderr</code>).</li>
</ul>

<pre><code># Save the top 10 processes by memory
ps aux --sort=-%mem | head -10 &gt; top_mem.txt

# Append the date to the log
date &gt;&gt; build.log

# Count lines of a file without printing it
wc -l &lt; /var/mail/user

# Discard errors from a noisy find
find / -name "*.conf" 2&gt; /dev/null</code></pre>

<h2>The /dev/null trick</h2>
<p><code>/dev/null</code> is a black hole: anything you write to it disappears. Redirecting <code>stderr</code> there silences errors; redirecting <code>stdout</code> discards normal output. Essential for clean scripts that don't spit noise into the terminal.</p>

<h2>tee: see it and save it at once</h2>
<p><code>tee</code> splits the output: it prints to the screen and saves to a file simultaneously. Useful when you want to monitor a process while logging it.</p>

<pre><code># Build, redirect errors to output, save everything to a log
make build 2&gt;&amp;1 | tee errors.log</code></pre>

<h2>Real composition: six commands, one answer</h2>
<p>Which <code>.js</code> files in your project have the most "TODO" comments and how many? One line:</p>

<pre><code>find . -name "*.js" -type f -exec grep -Hc "TODO" {} + | sort -t: -k2 -rn | head -20</code></pre>

<p>You chained <code>find</code>, <code>grep</code> and <code>sort</code> to answer a complex question. This is the <strong>Unix philosophy</strong>: small tools that compose.</p>

<blockquote>"Write programs that do one thing and do it well. Write programs to work together." — Doug McIlroy, inventor of the pipe</blockquote>

<p>Every command in the <a href="#" onclick="navigate('commands');return false;">Commands</a> section is designed to connect with the others. The terminal isn't a collection of isolated tools: it's a composition language. Learning a new command doesn't add one skill — it <strong>multiplies</strong> the ones you already have.</p>`
    }
  },
  /* ===================== AUGUST 2026 ===================== */
  {
    tag:'dotfiles', tagClass:'tag-dotfiles', date:'2026-08-31',
    es:{
      title:'Dotfiles: Tu Terminal como Código',
      excerpt:'Tu .bashrc, .vimrc y .gitconfig definen cómo se comporta tu terminal. Aprende a versionarlos con Git, gestionarlos con stow o chezmoi, y convertir tu configuración en algo portátil y reproducible.',
      content:`
<p>Tu terminal no es solo un programa: es <strong>tu</strong> terminal. Los alias que usas, el prompt que ves, los colores de tu editor, las teclas que Vim ejecuta... todo eso vive en archivos ocultos en tu directorio home. Se llaman <em>dotfiles</em> porque empiezan con un punto: <code>.bashrc</code>, <code>.vimrc</code>, <code>.gitconfig</code>.</p>

<h2>El problema de la configuración desperdigada</h2>
<p>Imagínate migrando a una máquina nueva. Sin tus dotfiles, pierdes cada alias que memorizaste, cada atajo de teclado, cada tema que calibraste a mano durante meses. Y si no los versionas, no hay forma de saber qué cambiaste ni cuándo. La solución es tratar tu configuración como código: versionada, portátil y reproducible.</p>

<h2>Qué incluyen los dotfiles típicos</h2>
<div class="art-chart">
  <div class="bar-row"><span class="bar-label">.bashrc / .zshrc</span><div class="bar-track"><div class="bar-fill" style="width:95%;background:#e09f3e"></div></div><span class="bar-val">95%</span></div>
  <div class="bar-row"><span class="bar-label">.vimrc / nvim</span><div class="bar-track"><div class="bar-fill" style="width:90%;background:#3ec9a7"></div></div><span class="bar-val">90%</span></div>
  <div class="bar-row"><span class="bar-label">.gitconfig</span><div class="bar-track"><div class="bar-fill" style="width:85%;background:#e06c60"></div></div><span class="bar-val">85%</span></div>
  <div class="bar-row"><span class="bar-label">.ssh/config</span><div class="bar-track"><div class="bar-fill" style="width:70%;background:#d4915e"></div></div><span class="bar-val">70%</span></div>
  <div class="bar-row"><span class="bar-label">.tmux.conf</span><div class="bar-track"><div class="bar-fill" style="width:65%;background:#8cb369"></div></div><span class="bar-val">65%</span></div>
  <div class="bar-row"><span class="bar-label">bin/ scripts</span><div class="bar-track"><div class="bar-fill" style="width:50%;background:#e09f3e"></div></div><span class="bar-val">50%</span></div>
</div>

<h2>Enfoque 1: Git bare repo (el clásico minimalista)</h2>
<p>Un truco elegante que no requiere instalar nada. Usas un repo Git "desnudo" (bare) en un directorio escondido, y apuntas tu home como árbol de trabajo. Solo versionas los archivos que eliges explícitamente.</p>

<pre><code># Creas el repo bare en ~/.cfg
git init --bare ~/.cfg

# Alias para gestionarlo sin teclear tanto
alias config='git --git-dir=$HOME/.cfg/ --work-tree=$HOME'

# Añades solo lo que quieres versionar
config add .bashrc .vimrc .gitconfig
config commit -m "init dotfiles"
config push -u origin main</code></pre>

<p>El truco es que <code>config status</code> solo te muestra lo que añades explícitamente, no los miles de archivos de tu home. Es lo más ligero que existe: una dependencia (Git) y cero herramientas extra.</p>

<h2>Enfoque 2: GNU Stow (la granja de symlinks)</h2>
<p><a href="https://www.gnu.org/software/stow/" target="_blank" rel="noopener">GNU Stow</a> es un gestor de symlinks con casi 30 años de historia. Guardas tus dotfiles en un directorio (<code>~/dotfiles</code>) organizados por "paquetes", y Stow crea los symlinks al home por ti.</p>

<pre><code>~/dotfiles/
├── bash/
│   └── .bashrc
├── vim/
│   └── .vimrc
└── git/
    └── .gitconfig

# Desde ~/dotfiles, instalas cada paquete
stow bash vim git</code></pre>

<p>Stow crea <code>~/.bashrc</code>, <code>~/.vimrc</code> y <code>~/.gitconfig</code> como symlinks a los archivos versionados. Eliminar un paquete es <code>stow -D vim</code> y el symlink desaparece sin tocar el archivo real. Limpio y reversible.</p>

<h2>Enfoque 3: chezmoi (el moderno)</h2>
<p><a href="https://github.com/twpayne/chezmoi" target="_blank" rel="noopener">chezmoi</a> es la herramienta más completa hoy. Usa plantillas (templates) para gestionar diferencias entre máquinas: tu portátil y tu servidor no necesitan el mismo <code>.gitconfig</code>, y chezmoi lo sabe.</p>

<pre><code># Instalación
sudo apt install chezmoi   # o: sh -c "$(curl -fsLS get.chezmoi.io)"

# Empiezas a gestionar un archivo
chezmoi add ~/.bashrc

# Editas la versión gestionada (no la real)
chezmoi edit ~/.bashrc

# Aplicas los cambios al home
chezmoi apply

# Clonas tu config en una máquina nueva con una línea
chezmoi init --apply tu-usuario</code></pre>

<p>chezmoi soporta plantillas, secretos cifrados con <a href="https://age-encryption.org/" target="_blank" rel="noopener">age</a> o <code>gpg</code>, y hooks para ejecutar scripts tras aplicar. Es la opción más potente si tienes varias máquinas o configuras servidores.</p>

<h2>Otras herramientas a considerar</h2>
<ul>
  <li><strong><a href="https://github.com/yadm-dev/yadm" target="_blank" rel="noopener">yadm</a></strong> — como el Git bare pero con plantillas y cifrado integrados.</li>
  <li><strong><a href="https://github.com/anishathalye/dotbot" target="_blank" rel="noopener">dotbot</a></strong> — un solo script de Python que crea symlinks según un YAML.</li>
  <li><strong><a href="https://github.com/webpro/awesome-dotfiles" target="_blank" rel="noopener">awesome-dotfiles</a></strong> — lista curada de repos de dotfiles de miles de usuarios para inspirarte.</li>
</ul>

<h2>Qué NO debes commitear jamás</h2>
<blockquote>Si contiene un token, una llave privada o una contraseña, no pertenece a tu repo público. Sin excepciones.</blockquote>

<ul>
  <li><strong><code>~/.ssh/id_*</code></strong> — llaves privadas SSH. Si las subes por error, rótalas ya.</li>
  <li><strong><code>~/.netrc</code></strong> — credenciales HTTP para curl/git.</li>
  <li><strong><code>~/.aws/credentials</code></strong> — claves de AWS.</li>
  <li><strong><code>~/.gnupg/</code></strong> — tus llaves GPG privadas.</li>
  <li>Cualquier archivo con <code>TOKEN=</code>, <code>API_KEY=</code> o <code>PASSWORD=</code>.</li>
</ul>

<p>Si necesitas incluir datos sensibles, usa el soporte de secretos de chezmoi o <a href="https://github.com/AGWA/git-crypt" target="_blank" rel="noopener">git-crypt</a> para cifrar archivos concretos del repo.</p>

<h2>Flujo recomendado para empezar</h2>
<p>Si nunca has gestionado tus dotfiles, empieza con el enfoque bare de Git. Es una línea de configuración y un alias. Cuando te pique el bicho de tener tu terminal perfectamente reproducible, migra a chezmoi. La curva es suave y el beneficio es enorme: una máquina nueva se configura en un comando.</p>

<p>Cada comando de la sección de <a href="#" onclick="navigate('commands');return false;">Comandos</a> se puede envolver en un alias dentro de tu <code>.bashrc</code>. Cuando versionas ese archivo, estás versionando tu forma de trabajar con la terminal. Y eso, en el fondo, es versionar tu productividad.</p>`
    },
    en:{
      title:'Dotfiles: Your Terminal as Code',
      excerpt:'Your .bashrc, .vimrc and .gitconfig define how your terminal behaves. Learn to version them with Git, manage them with stow or chezmoi, and turn your config into something portable and reproducible.',
      content:`
<p>Your terminal isn't just a program: it's <strong>your</strong> terminal. The aliases you use, the prompt you see, your editor's colors, the keys Vim runs... all of that lives in hidden files in your home directory. They're called <em>dotfiles</em> because they start with a dot: <code>.bashrc</code>, <code>.vimrc</code>, <code>.gitconfig</code>.</p>

<h2>The problem with scattered config</h2>
<p>Imagine migrating to a new machine. Without your dotfiles, you lose every alias you memorized, every keyboard shortcut, every theme you calibrated by hand over months. And if you don't version them, there's no way to know what you changed or when. The solution is to treat your config as code: versioned, portable, and reproducible.</p>

<h2>What typical dotfiles include</h2>
<div class="art-chart">
  <div class="bar-row"><span class="bar-label">.bashrc / .zshrc</span><div class="bar-track"><div class="bar-fill" style="width:95%;background:#e09f3e"></div></div><span class="bar-val">95%</span></div>
  <div class="bar-row"><span class="bar-label">.vimrc / nvim</span><div class="bar-track"><div class="bar-fill" style="width:90%;background:#3ec9a7"></div></div><span class="bar-val">90%</span></div>
  <div class="bar-row"><span class="bar-label">.gitconfig</span><div class="bar-track"><div class="bar-fill" style="width:85%;background:#e06c60"></div></div><span class="bar-val">85%</span></div>
  <div class="bar-row"><span class="bar-label">.ssh/config</span><div class="bar-track"><div class="bar-fill" style="width:70%;background:#d4915e"></div></div><span class="bar-val">70%</span></div>
  <div class="bar-row"><span class="bar-label">.tmux.conf</span><div class="bar-track"><div class="bar-fill" style="width:65%;background:#8cb369"></div></div><span class="bar-val">65%</span></div>
  <div class="bar-row"><span class="bar-label">bin/ scripts</span><div class="bar-track"><div class="bar-fill" style="width:50%;background:#e09f3e"></div></div><span class="bar-val">50%</span></div>
</div>

<h2>Approach 1: Git bare repo (the minimalist classic)</h2>
<p>An elegant trick that requires installing nothing. You use a "bare" Git repo in a hidden directory, and point your home as the working tree. You only version the files you explicitly choose.</p>

<pre><code># Create the bare repo at ~/.cfg
git init --bare ~/.cfg

# Alias to manage it without typing too much
alias config='git --git-dir=$HOME/.cfg/ --work-tree=$HOME'

# Add only what you want to version
config add .bashrc .vimrc .gitconfig
config commit -m "init dotfiles"
config push -u origin main</code></pre>

<p>The trick is that <code>config status</code> only shows what you explicitly add, not the thousands of files in your home. It's the lightest option that exists: one dependency (Git) and zero extra tools.</p>

<h2>Approach 2: GNU Stow (the symlink farm)</h2>
<p><a href="https://www.gnu.org/software/stow/" target="_blank" rel="noopener">GNU Stow</a> is a symlink manager with almost 30 years of history. You keep your dotfiles in a directory (<code>~/dotfiles</code>) organized by "packages", and Stow creates the symlinks to your home for you.</p>

<pre><code>~/dotfiles/
├── bash/
│   └── .bashrc
├── vim/
│   └── .vimrc
└── git/
    └── .gitconfig

# From ~/dotfiles, install each package
stow bash vim git</code></pre>

<p>Stow creates <code>~/.bashrc</code>, <code>~/.vimrc</code> and <code>~/.gitconfig</code> as symlinks to the versioned files. Removing a package is <code>stow -D vim</code> and the symlink disappears without touching the real file. Clean and reversible.</p>

<h2>Approach 3: chezmoi (the modern one)</h2>
<p><a href="https://github.com/twpayne/chezmoi" target="_blank" rel="noopener">chezmoi</a> is the most complete tool today. It uses templates to manage differences between machines: your laptop and your server don't need the same <code>.gitconfig</code>, and chezmoi knows it.</p>

<pre><code># Install
sudo apt install chezmoi   # or: sh -c "$(curl -fsLS get.chezmoi.io)"

# Start managing a file
chezmoi add ~/.bashrc

# Edit the managed version (not the real one)
chezmoi edit ~/.bashrc

# Apply changes to your home
chezmoi apply

# Clone your config on a new machine with one line
chezmoi init --apply your-user</code></pre>

<p>chezmoi supports templates, encrypted secrets with <a href="https://age-encryption.org/" target="_blank" rel="noopener">age</a> or <code>gpg</code>, and hooks to run scripts after applying. It's the most powerful option if you have several machines or configure servers.</p>

<h2>Other tools to consider</h2>
<ul>
  <li><strong><a href="https://github.com/yadm-dev/yadm" target="_blank" rel="noopener">yadm</a></strong> — like the Git bare approach but with templates and encryption built in.</li>
  <li><strong><a href="https://github.com/anishathalye/dotbot" target="_blank" rel="noopener">dotbot</a></strong> — a single Python script that creates symlinks based on a YAML file.</li>
  <li><strong><a href="https://github.com/webpro/awesome-dotfiles" target="_blank" rel="noopener">awesome-dotfiles</a></strong> — curated list of thousands of users' dotfiles repos for inspiration.</li>
</ul>

<h2>What you must NEVER commit</h2>
<blockquote>If it contains a token, a private key, or a password, it doesn't belong in your public repo. No exceptions.</blockquote>

<ul>
  <li><strong><code>~/.ssh/id_*</code></strong> — private SSH keys. If you upload them by mistake, rotate them now.</li>
  <li><strong><code>~/.netrc</code></strong> — HTTP credentials for curl/git.</li>
  <li><strong><code>~/.aws/credentials</code></strong> — AWS keys.</li>
  <li><strong><code>~/.gnupg/</code></strong> — your private GPG keys.</li>
  <li>Any file with <code>TOKEN=</code>, <code>API_KEY=</code>, or <code>PASSWORD=</code>.</li>
</ul>

<p>If you need to include sensitive data, use chezmoi's secret support or <a href="https://github.com/AGWA/git-crypt" target="_blank" rel="noopener">git-crypt</a> to encrypt specific files in the repo.</p>

<h2>Recommended flow to start</h2>
<p>If you've never managed your dotfiles, start with the Git bare approach. It's one config line and one alias. When you get the bug of having your perfectly reproducible terminal, migrate to chezmoi. The learning curve is gentle and the payoff is huge: a new machine is configured with a single command.</p>

<p>Every command in the <a href="#" onclick="navigate('commands');return false;">Commands</a> section can be wrapped in an alias inside your <code>.bashrc</code>. When you version that file, you're versioning your way of working with the terminal. And that, in the end, is versioning your productivity.</p>`
    }
  }, 
  /* ===================== SEPTEMBER 2026 ===================== */
  {
    tag:'ebpf', tagClass:'tag-ebpf', date:'2026-09-15',
    es:{
      title:'eBPF: Programas Dentro del Kernel',
      excerpt:'eBPF te permite ejecutar programas sandboxed dentro del kernel de Linux sin escribir módulos. Es la tecnología detrás de Cilium, Falco y bpftrace, y está reescribiendo cómo se hacen observabilidad, red y seguridad.',
      content:`
<p>Tradicionalmente, si querías hacer algo dentro del kernel de Linux —interceptar una syscall, filtrar un paquete de red, medir latencia— tenías dos opciones: escribir un módulo del kernel (peligroso, puede tirar todo el sistema) o parchear el kernel y recompilar (lento, intratable). <strong>eBPF</strong> cambió eso: ahora puedes cargar programas pequeños y seguros que se ejecutan <em>dentro</em> del kernel, en un sandbox, sin tocar su código fuente.</p>

<h2>Qué se hace con eBPF hoy</h2>
<div class="art-chart">
  <div class="bar-row"><span class="bar-label">Observabilidad</span><div class="bar-track"><div class="bar-fill" style="width:95%;background:#e09f3e"></div></div><span class="bar-val">Tracing</span></div>
  <div class="bar-row"><span class="bar-label">Redes</span><div class="bar-track"><div class="bar-fill" style="width:90%;background:#3ec9a7"></div></div><span class="bar-val">Filtro</span></div>
  <div class="bar-row"><span class="bar-label">Seguridad</span><div class="bar-track"><div class="bar-fill" style="width:85%;background:#e06c60"></div></div><span class="bar-val">Runtime</span></div>
  <div class="bar-row"><span class="bar-label">Performance</span><div class="bar-track"><div class="bar-fill" style="width:80%;background:#d4915e"></div></div><span class="bar-val">Profiling</span></div>
  <div class="bar-row"><span class="bar-label">Traza de syscalls</span><div class="bar-track"><div class="bar-fill" style="width:75%;background:#8cb369"></div></div><span class="bar-val">Audit</span></div>
</div>

<h2>Cómo funciona</h2>
<p>eBPF (extended Berkeley Packet Filter) es una <strong>máquina virtual dentro del kernel</strong>. Escribes programas en un lenguaje assembly restrictivo (o los generas desde C con <code>clang</code>), el kernel los carga, un <strong>verifier</strong> comprueba que no puedan colgarse ni acceder a memoria prohibida, y luego un compilador JIT los ejecuta a velocidad nativa. Es seguro y rápido a la vez.</p>

<p>El flujo: tú escribes un programa eBPF → el verifier lo aprueba → se adjunta a un "hook" (una syscall, un punto de red, un tracepoint) → se ejecuta cada vez que ese hook se dispara → los datos viajan a userspace vía <em>ring buffers</em> o <em>maps</em>.</p>

<h2>bpftrace: el strace del futuro</h2>
<p><a href="https://github.com/bpftrace/bpftrace" target="_blank" rel="noopener">bpftrace</a> es un lenguaje de alto nivel para escribir probes eBPF con una sola línea. Es lo que <code>strace</code> siempre quiso ser.</p>

<pre><code># Contar cuántas veces cada proceso llama a open()
bpftrace -e 'tracepoint:syscalls:sys_enter_openat { @[comm] = count(); }'

# Medir latency de lectura por proceso
bpftrace -e 'tracepoint:syscalls:sys_enter_readat { @[comm] = count(); }'

# Ver quién abre qué archivo (trace completo)
bpftrace -e 'tracepoint:syscalls:sys_enter_openat { printf("%s abre %s\\n", comm, str(args-&gt;filename)); }'</code></pre>

<p>Sin parar el sistema, sin reiniciar, sin módulos. Cargas el probe, ves los datos, lo quitas.</p>

<h2>Cilium: redes con eBPF</h2>
<p><a href="https://github.com/cilium/cilium" target="_blank" rel="noopener">Cilium</a> reemplaza la lógica de red tradicional de Kubernetes con eBPF. En vez de iptables (lento y propenso a errores), Cilium programa el kernel directamente para filtrar paquetes, balancear carga y aplicar políticas de seguridad a velocidad de línea. GKE, AWS y EKS ya lo ofrecen como opción de red por defecto.</p>

<h2>Falco: seguridad en runtime</h2>
<p><a href="https://github.com/falcosecurity/falco" target="_blank" rel="noopener">Falco</a> usa eBPF para detectar comportamientos sospechosos en tiempo real: un shell abierto dentro de un contenedor, un archivo sensible leído, una conexión inesperada. Es como un IDS (intrusion detection system) pero vive dentro del kernel, así que ve todo sin overhead.</p>

<pre><code># Falco detectando un shell dentro de un contenedor (regla típica)
rule: Shell in Container
  desc: Detect shell access inside a container
  condition: container.id != "" and proc.name in (bash, sh, zsh)</code></pre>

<h2>Por qué importa</h2>
<blockquote>eBPF te dio un observatorio dentro del kernel sin reinicios, sin módulos y sin riesgo. Lo que antes requería un parche al kernel ahora es un programa cargado en milisegundos.</blockquote>

<p>Si administras sistemas Linux en 2026, eBPF ya es parte de tu vida aunque no lo sepas — tu orquestador de contenedores probablemente lo usa por debajo. Las herramientas de la sección de <a href="#" onclick="navigate('commands');return false;">Comandos</a> como <code>ss</code>, <code>top</code> y <code>ps</code> te muestran lo que pasa en userspace; eBPF te muestra lo que pasa <strong>dentro</strong> del kernel. Es el siguiente nivel de visibilidad.</p>`
    },
    en:{
      title:'eBPF: Programs Inside the Kernel',
      excerpt:'eBPF lets you run sandboxed programs inside the Linux kernel without writing modules. It is the technology behind Cilium, Falco and bpftrace, and is rewriting how observability, networking and security are done.',
      content:`
<p>Traditionally, if you wanted to do something inside the Linux kernel —intercept a syscall, filter a network packet, measure latency— you had two options: write a kernel module (dangerous, can crash the whole system) or patch the kernel and recompile (slow, unwieldy). <strong>eBPF</strong> changed that: now you can load small, safe programs that run <em>inside</em> the kernel, in a sandbox, without touching its source code.</p>

<h2>What eBPF is used for today</h2>
<div class="art-chart">
  <div class="bar-row"><span class="bar-label">Observability</span><div class="bar-track"><div class="bar-fill" style="width:95%;background:#e09f3e"></div></div><span class="bar-val">Tracing</span></div>
  <div class="bar-row"><span class="bar-label">Networking</span><div class="bar-track"><div class="bar-fill" style="width:90%;background:#3ec9a7"></div></div><span class="bar-val">Filter</span></div>
  <div class="bar-row"><span class="bar-label">Security</span><div class="bar-track"><div class="bar-fill" style="width:85%;background:#e06c60"></div></div><span class="bar-val">Runtime</span></div>
  <div class="bar-row"><span class="bar-label">Performance</span><div class="bar-track"><div class="bar-fill" style="width:80%;background:#d4915e"></div></div><span class="bar-val">Profiling</span></div>
  <div class="bar-row"><span class="bar-label">Syscall trace</span><div class="bar-track"><div class="bar-fill" style="width:75%;background:#8cb369"></div></div><span class="bar-val">Audit</span></div>
</div>

<h2>How it works</h2>
<p>eBPF (extended Berkeley Packet Filter) is a <strong>virtual machine inside the kernel</strong>. You write programs in a restrictive assembly language (or generate them from C with <code>clang</code>), the kernel loads them, a <strong>verifier</strong> checks they can't hang or access forbidden memory, and then a JIT compiler runs them at native speed. It's safe and fast at the same time.</p>

<p>The flow: you write an eBPF program → the verifier approves it → it attaches to a "hook" (a syscall, a network point, a tracepoint) → it runs every time that hook fires → data travels to userspace via <em>ring buffers</em> or <em>maps</em>.</p>

<h2>bpftrace: the strace of the future</h2>
<p><a href="https://github.com/bpftrace/bpftrace" target="_blank" rel="noopener">bpftrace</a> is a high-level language for writing eBPF probes in a single line. It's what <code>strace</code> always wanted to be.</p>

<pre><code># Count how many times each process calls open()
bpftrace -e 'tracepoint:syscalls:sys_enter_openat { @[comm] = count(); }'

# Measure read latency per process
bpftrace -e 'tracepoint:syscalls:sys_enter_readat { @[comm] = count(); }'

# See who opens which file (full trace)
bpftrace -e 'tracepoint:syscalls:sys_enter_openat { printf("%s opens %s\\n", comm, str(args-&gt;filename)); }'</code></pre>

<p>Without stopping the system, without rebooting, without modules. You load the probe, see the data, remove it.</p>

<h2>Cilium: networking with eBPF</h2>
<p><a href="https://github.com/cilium/cilium" target="_blank" rel="noopener">Cilium</a> replaces traditional Kubernetes networking logic with eBPF. Instead of iptables (slow and error-prone), Cilium programs the kernel directly to filter packets, load balance and enforce security policies at line speed. GKE, AWS and EKS already offer it as a default networking option.</p>

<h2>Falco: runtime security</h2>
<p><a href="https://github.com/falcosecurity/falco" target="_blank" rel="noopener">Falco</a> uses eBPF to detect suspicious behavior in real time: a shell opened inside a container, a sensitive file read, an unexpected connection. It's like an IDS (intrusion detection system) but it lives inside the kernel, so it sees everything with no overhead.</p>

<pre><code># Falco detecting a shell inside a container (typical rule)
rule: Shell in Container
  desc: Detect shell access inside a container
  condition: container.id != "" and proc.name in (bash, sh, zsh)</code></pre>

<h2>Why it matters</h2>
<blockquote>eBPF gave you an observatory inside the kernel with no reboots, no modules and no risk. What used to require a kernel patch is now a program loaded in milliseconds.</blockquote>

<p>If you administer Linux systems in 2026, eBPF is already part of your life even if you don't know it — your container orchestrator probably uses it under the hood. The tools in the <a href="#" onclick="navigate('commands');return false;">Commands</a> section like <code>ss</code>, <code>top</code> and <code>ps</code> show you what happens in userspace; eBPF shows you what happens <strong>inside</strong> the kernel. It's the next level of visibility.</p>`
    }
  },
  /* ===================== OCTOBER 2026 ===================== */
  {
    tag:'nix', tagClass:'tag-nix', date:'2026-10-24',
    es:{
      title:'Nix: Tu Sistema como Código Declarativo',
      excerpt:'Nix y NixOS tratan tu sistema entero como código: cada paquete, configuración y servicio se declara en un archivo reproducible. Reproducibilidad total, rollback instantáneo y un solo comando para clonar tu setup.',
      content:`
<p>En agosto hablamos de <a href="#" onclick="navigate('blog');return false;">dotfiles</a>: versionar tu configuración con Git. Pero ¿qué pasa con el resto del sistema? Los paquetes que tienes instalados, los servicios que corren, tu entorno de desarrollo... todo eso también es configuración, y en la mayoría de distros es imposible de reproducir exactamente. <strong>Nix</strong> lo cambia: trata tu sistema entero como código declarativo.</p>

<h2>La idea: todo es una función pura</h2>
<p>Nix es un gestor de paquetes que instala cada versión de cada paquete en su propio directorio único dentro de <code>/nix/store</code> — por ejemplo, <code>/nix/store/a3b2c1-bash-5.2.15</code>. No hay un <code>/usr/bin/bash</code> compartido; cada programa ve exactamente las dependencias que necesita. Las builds son <strong>funciones puras</strong>: mismas entradas, misma salida, sin side effects.</p>

<h2>Qué puede gestionar Nix</h2>
<div class="art-chart">
  <div class="bar-row"><span class="bar-label">Paquetes del sistema</span><div class="bar-track"><div class="bar-fill" style="width:95%;background:#e09f3e"></div></div><span class="bar-val">Total</span></div>
  <div class="bar-row"><span class="bar-label">Dotfiles (home-manager)</span><div class="bar-track"><div class="bar-fill" style="width:90%;background:#3ec9a7"></div></div><span class="bar-val">Tu home</span></div>
  <div class="bar-row"><span class="bar-label">Entornos de dev</span><div class="bar-track"><div class="bar-fill" style="width:85%;background:#e06c60"></div></div><span class="bar-val">Repro</span></div>
  <div class="bar-row"><span class="bar-label">Servicios (NixOS)</span><div class="bar-track"><div class="bar-fill" style="width:80%;background:#d4915e"></div></div><span class="bar-val">Systemd</span></div>
  <div class="bar-row"><span class="bar-label">Usuarios y grupos</span><div class="bar-track"><div class="bar-fill" style="width:70%;background:#8cb369"></div></div><span class="bar-val">Declarativo</span></div>
  <div class="bar-row"><span class="bar-label">Secretos (sops-nix)</span><div class="bar-track"><div class="bar-fill" style="width:55%;background:#e09f3e"></div></div><span class="bar-val">Cifrado</span></div>
</div>

<h2>/nix/store y las generaciones</h2>
<p>Como cada versión vive en su propia ruta en <code>/nix/store</code>, instalar algo nuevo nunca sobrescribe lo anterior. Cada cambio crea una <strong>generación</strong>. Si algo se rompe, vuelves a la generación anterior con un comando:</p>

<pre><code># Volver a la configuración anterior del sistema
nixos-rebuild switch --rollback

# Volver al perfil anterior de paquetes de tu usuario
nix profile rollback</code></pre>

<p>No hay "desinstalar y rezar". Cada generación es inmutable y siempre está ahí. Es como tener Time Machine para tu sistema operativo.</p>

<h2>NixOS: la distro declarativa</h2>
<p><a href="https://github.com/NixOS/nixpkgs" target="_blank" rel="noopener">NixOS</a> es una distribución Linux donde TODO —paquetes, servicios, usuarios, red, kernel— se declara en un archivo: <code>/etc/nixos/configuration.nix</code>. Un ejemplo mínimo:</p>

<pre><code># /etc/nixos/configuration.nix
{ config, pkgs, ... }:
{
  # Paquetes del sistema
  environment.systemPackages = with pkgs; [
    vim git ripgrep btop
  ];

  # Servicios
  services.nginx.enable = true;
  services.openssh.enable = true;

  # Usuario
  users.users.ana = {
    isNormalUser = true;
    extraGroups = [ "wheel" ];
  };
}</code></pre>

<p>Aplicas con <code>nixos-rebuild switch</code> y el sistema entero se ajusta. Si tu disco se muere, instalas NixOS en una máquina nueva, copias tu <code>configuration.nix</code>, corres rebuild, y tienes exactamente el mismo sistema. Cero configuración manual.</p>

<h2>home-manager: tu home como código</h2>
<p>Si en agosto versionaste tus dotfiles con Git o stow, <a href="https://github.com/nix-community/home-manager" target="_blank" rel="noopener">home-manager</a> es el siguiente nivel. En vez de symlinks, declaras tu configuración en Nix y él la genera:</p>

<pre><code># home.nix
{ pkgs, ... }:
{
  home.packages = with pkgs; [ ripgrep fd bat ];

  programs.git = {
    enable = true;
    userName = "Ana";
    userEmail = "ana@ejemplo.com";
    aliases = { st = "status"; co = "checkout"; };
  };

  programs.bash.enable = true;
}</code></pre>

<p>Una línea aplica todo: <code>home-manager switch</code>. Tu <code>.gitconfig</code>, tus alias, tus paquetes — todo declarado en un solo archivo versionable.</p>

<h2>Flakes: el modo moderno</h2>
<p>Los <a href="https://nixos.wiki/wiki/Flakes" target="_blank" rel="noopener">flakes</a> son la forma moderna y reproducible de usar Nix. Un <code>flake.nix</code> declara tus entradas y salidas con un lockfile que pinta las versiones exactas:</p>

<pre><code># Entorno de dev reproducible con una línea
nix develop github:NixOS/nixpkgs/nixos-24.05#python3

# Ejecuta un programa sin instalarlo
nix run github:NixOS/nixpkgs#cowsay "hola"

# Construye un proyecto definido en flake.nix
nix build .#mi-app</code></pre>

<p>Sin "funciona en mi máquina". El lockfile garantiza que tu colega en otro continente tenga las mismas versiones exactas que tú.</p>

<h2>La curva de aprendizaje</h2>
<blockquote>Nix tiene la curva de aprendizaje más empinada del ecosistema Linux. Pero una vez que lo internalizas, volver a una distro tradicional se siente como programar sin control de versiones.</blockquote>

<p>El lenguaje Nix es raro (parece JSON con funciones), la documentación está fragmentada, y los errores pueden ser crípticos. Pero la comunidad es activa y hay recursos excelentes como <a href="https://nix.dev/" target="_blank" rel="noopener">nix.dev</a> y <a href="https://search.nixos.org/packages" target="_blank" rel="noopener">search.nixos.org</a>.</p>

<p>Si te interesa la reproducibilidad total —desde el kernel hasta tu prompt— empieza por home-manager sobre tu distro actual. Cuando pique el bicho, migra a NixOS. Es el camino natural que muchos seguimos, y conecta directamente con la filosofía de versionar tu configuración que vimos en la sección de <a href="#" onclick="navigate('commands');return false;">Comandos</a>: cada paquete, cada alias, cada servicio — todo es código.</p>`
    },
    en:{
      title:'Nix: Your System as Declarative Code',
      excerpt:'Nix and NixOS treat your entire system as code: every package, config and service is declared in a reproducible file. Total reproducibility, instant rollback and a single command to clone your setup.',
      content:`
<p>In August we talked about <a href="#" onclick="navigate('blog');return false;">dotfiles</a>: versioning your config with Git. But what about the rest of the system? The packages you have installed, the services that run, your dev environment... all of that is also configuration, and in most distros it's impossible to reproduce exactly. <strong>Nix</strong> changes that: it treats your entire system as declarative code.</p>

<h2>The idea: everything is a pure function</h2>
<p>Nix is a package manager that installs every version of every package in its own unique directory inside <code>/nix/store</code> — for example, <code>/nix/store/a3b2c1-bash-5.2.15</code>. There's no shared <code>/usr/bin/bash</code>; each program sees exactly the dependencies it needs. Builds are <strong>pure functions</strong>: same inputs, same output, no side effects.</p>

<h2>What Nix can manage</h2>
<div class="art-chart">
  <div class="bar-row"><span class="bar-label">System packages</span><div class="bar-track"><div class="bar-fill" style="width:95%;background:#e09f3e"></div></div><span class="bar-val">Total</span></div>
  <div class="bar-row"><span class="bar-label">Dotfiles (home-manager)</span><div class="bar-track"><div class="bar-fill" style="width:90%;background:#3ec9a7"></div></div><span class="bar-val">Your home</span></div>
  <div class="bar-row"><span class="bar-label">Dev environments</span><div class="bar-track"><div class="bar-fill" style="width:85%;background:#e06c60"></div></div><span class="bar-val">Repro</span></div>
  <div class="bar-row"><span class="bar-label">Services (NixOS)</span><div class="bar-track"><div class="bar-fill" style="width:80%;background:#d4915e"></div></div><span class="bar-val">Systemd</span></div>
  <div class="bar-row"><span class="bar-label">Users and groups</span><div class="bar-track"><div class="bar-fill" style="width:70%;background:#8cb369"></div></div><span class="bar-val">Declarative</span></div>
  <div class="bar-row"><span class="bar-label">Secrets (sops-nix)</span><div class="bar-track"><div class="bar-fill" style="width:55%;background:#e09f3e"></div></div><span class="bar-val">Encrypted</span></div>
</div>

<h2>/nix/store and generations</h2>
<p>Since every version lives in its own path in <code>/nix/store</code>, installing something new never overwrites the old one. Every change creates a <strong>generation</strong>. If something breaks, you go back to the previous generation with one command:</p>

<pre><code># Roll back the system to the previous configuration
nixos-rebuild switch --rollback

# Roll back your user's package profile
nix profile rollback</code></pre>

<p>No "uninstall and pray". Every generation is immutable and always there. It's like having Time Machine for your operating system.</p>

<h2>NixOS: the declarative distro</h2>
<p><a href="https://github.com/NixOS/nixpkgs" target="_blank" rel="noopener">NixOS</a> is a Linux distribution where EVERYTHING —packages, services, users, networking, kernel— is declared in one file: <code>/etc/nixos/configuration.nix</code>. A minimal example:</p>

<pre><code># /etc/nixos/configuration.nix
{ config, pkgs, ... }:
{
  # System packages
  environment.systemPackages = with pkgs; [
    vim git ripgrep btop
  ];

  # Services
  services.nginx.enable = true;
  services.openssh.enable = true;

  # User
  users.users.ana = {
    isNormalUser = true;
    extraGroups = [ "wheel" ];
  };
}</code></pre>

<p>You apply it with <code>nixos-rebuild switch</code> and the entire system adjusts. If your disk dies, you install NixOS on a new machine, copy your <code>configuration.nix</code>, run rebuild, and you have the exact same system. Zero manual configuration.</p>

<h2>home-manager: your home as code</h2>
<p>If in August you versioned your dotfiles with Git or stow, <a href="https://github.com/nix-community/home-manager" target="_blank" rel="noopener">home-manager</a> is the next level. Instead of symlinks, you declare your config in Nix and it generates it:</p>

<pre><code># home.nix
{ pkgs, ... }:
{
  home.packages = with pkgs; [ ripgrep fd bat ];

  programs.git = {
    enable = true;
    userName = "Ana";
    userEmail = "ana@example.com";
    aliases = { st = "status"; co = "checkout"; };
  };

  programs.bash.enable = true;
}</code></pre>

<p>One line applies everything: <code>home-manager switch</code>. Your <code>.gitconfig</code>, your aliases, your packages — all declared in a single versionable file.</p>

<h2>Flakes: the modern way</h2>
<p><a href="https://nixos.wiki/wiki/Flakes" target="_blank" rel="noopener">Flakes</a> are the modern, reproducible way to use Nix. A <code>flake.nix</code> declares your inputs and outputs with a lockfile that pins exact versions:</p>

<pre><code># Reproducible dev environment with one line
nix develop github:NixOS/nixpkgs/nixos-24.05#python3

# Run a program without installing it
nix run github:NixOS/nixpkgs#cowsay "hello"

# Build a project defined in flake.nix
nix build .#my-app</code></pre>

<p>No more "works on my machine". The lockfile guarantees your colleague on another continent has the exact same versions as you.</p>

<h2>The learning curve</h2>
<blockquote>Nix has the steepest learning curve in the Linux ecosystem. But once it clicks, going back to a traditional distro feels like programming without version control.</blockquote>

<p>The Nix language is unusual (looks like JSON with functions), documentation is fragmented, and errors can be cryptic. But the community is active and there are excellent resources like <a href="https://nix.dev/" target="_blank" rel="noopener">nix.dev</a> and <a href="https://search.nixos.org/packages" target="_blank" rel="noopener">search.nixos.org</a>.</p>

<p>If you're interested in total reproducibility —from the kernel to your prompt— start with home-manager on your current distro. When the bug bites, migrate to NixOS. It's the natural path many of us followed, and it connects directly with the philosophy of versioning your config we saw in the <a href="#" onclick="navigate('commands');return false;">Commands</a> section: every package, every alias, every service — all code.</p>`
    }
  },
  /* ===================== NOVEMBER 2026 ===================== */
  {
    tag:'ai', tagClass:'tag-ai', date:'2026-11-28',
    es:{
      title:'IA Local en la Terminal: LLMs sin Nube',
      excerpt:'ollama, aider y llm traen modelos de lenguaje a tu terminal sin enviar datos a la nube. Cómo correr LLMs localmente, integrarlos con tu flujo de comandos y mantener tu código privado.',
      content:`
<p>En 2026, la IA generativa dejó de ser algo que solo pasa en el navegador. Tus modelos favoritos —Llama, Phi, Qwen— pueden correr <strong>dentro de tu terminal</strong>, sin enviar ni un byte a la nube. Eso significa privacidad total, costo cero por token, y la capacidad de trabajar offline. Y lo mejor: se integran con el mismo flujo de pipes y composición que vimos en <a href="#" onclick="navigate('blog');return false;">el artículo de pipes</a>.</p>

<h2>Por qué correr IA localmente</h2>
<div class="art-chart">
  <div class="bar-row"><span class="bar-label">Privacidad</span><div class="bar-track"><div class="bar-fill" style="width:98%;background:#e09f3e"></div></div><span class="bar-val">Tu data</span></div>
  <div class="bar-row"><span class="bar-label">Costo</span><div class="bar-track"><div class="bar-fill" style="width:95%;background:#3ec9a7"></div></div><span class="bar-val">0/token</span></div>
  <div class="bar-row"><span class="bar-label">Offline</span><div class="bar-track"><div class="bar-fill" style="width:90%;background:#e06c60"></div></div><span class="bar-val">Sin red</span></div>
  <div class="bar-row"><span class="bar-label">Latencia</span><div class="bar-track"><div class="bar-fill" style="width:85%;background:#d4915e"></div></div><span class="bar-val">Instant</span></div>
  <div class="bar-row"><span class="bar-label">Sin rate limits</span><div class="bar-track"><div class="bar-fill" style="width:80%;background:#8cb369"></div></div><span class="bar-val">Ilimitado</span></div>
</div>

<h2>ollama: el runtime más fácil</h2>
<p><a href="https://github.com/ollama/ollama" target="_blank" rel="noopener">ollama</a> es a los LLMs lo que Docker a los contenedores: un empaquetador que te oculta la complejidad. Descargas un modelo con un comando y lo corres con otro. Sin Python, sin CUDA toolchain, sin compilar nada.</p>

<pre><code># Instalar (una línea)
curl -fsSL https://ollama.com/install.sh | sh

# Descargar un modelo pequeño y rápido
ollama pull llama3.2

# Correrlo en modo interactivo
ollama run llama3.2

# Generar texto desde un prompt directo
ollama run llama3.2 "explica qué hace grep -rn en una línea"</code></pre>

<p>ollama expone una API local en <code>localhost:11434</code>, así que cualquier herramienta que hable HTTP puede usar tus modelos: editores, scripts, otros CLIs.</p>

<h2>llama.cpp: el motor que lo arranca todo</h2>
<p>Debajo de ollama (y de casi todo el ecosistema local) está <a href="https://github.com/ggerganov/llama.cpp" target="_blank" rel="noopener">llama.cpp</a>: una implementación en C/C++ que corre LLMs en CPU, GPU o ambos, sin depender de PyTorch. Su aportación clave fue la cuantización — comprimir modelos de 16 bits a 4 bits para que quepan en RAM consumer y sigan siendo útiles.</p>

<blockquote>Un modelo de 7B parámetros en 4-bit ocupa ~4 GB de RAM. Cabe en un portátil de hace 4 años.</blockquote>

<h2>llm: pipes con inteligencia</h2>
<p><a href="https://github.com/simonw/llm" target="_blank" rel="noopener">llm</a> (por Simon Willison) es la pieza que une la IA con la filosofía Unix. Es un CLI que toma texto de stdin y devuelve texto a stdout — es decir, se integra con pipes como cualquier otro comando.</p>

<pre><code># Explicar un error de log
tail /var/log/syslog | llm "¿qué significa este error?"

# Revisar un diff de git
git diff | llm "revisa este cambio y dime si hay bugs"

# Generar un comando y ejecutarlo (con cuidado)
llm "comando para encontrar archivos modificados hoy" | sh

# Resumir la salida de un comando largo
journalctl -u nginx --since "1 hour ago" | llm "resume los problemas"</code></pre>

<p>Esto es composition en estado puro: <code>llm</code> es un filtro más en tu pipeline, como <code>grep</code> o <code>awk</code>, pero que "entiende" lo que pasa por él.</p>

<h2>aider: pair programming con IA</h2>
<p><a href="https://github.com/Aider-AI/aider" target="_blank" rel="noopener">aider</a> es un pair programmer que vive en tu terminal. Lo lanzas dentro de un repo de git, le describes un cambio en lenguaje natural, y él edita los archivos, hace el commit con un mensaje autogenerado y te muestra el diff para aprobar.</p>

<pre><code># Instalar
pip install aider-chat

# Lanzar dentro de un repo (usa tu API key o ollama local)
aider --model ollama/llama3.2

# Dentro de aider:
&gt; añade manejo de errores a la función fetch_user en src/api.py
&gt; refactoriza database.py para usar connection pool
&gt; /commit</code></pre>

<p>aider puede trabajar con modelos locales vía ollama, así que tu código fuente nunca sale de tu máquina. Para repos privados o sensibles, esto es no negociable.</p>

<h2>Qué hardware necesitas</h2>
<ul>
  <li><strong>7B parámetros (Llama 3.2, Phi-3):</strong> 8 GB RAM. Corre en CPU, ~10 tokens/seg.</li>
  <li><strong>13B parámetros:</strong> 16 GB RAM. CPU viable, mejor con GPU.</li>
  <li><strong>70B parámetros:</strong> 48 GB RAM/VRAM. Necesitas GPU seria (Mac Studio, servidor).</li>
</ul>

<p>La buena noticia: los modelos de 7B de 2026 son mejores que los de 70B de 2023. Para tareas de terminal —explicar comandos, revisar diffs, generar scripts— un 7B local basta y sobra.</p>

<h2>Privacidad: la ventaja real</h2>
<blockquote>Cuando mandas tu código a una API en la nube, no sabes quién lo ve, dónde se guarda ni durante cuánto. Cuando corres el modelo localmente, la respuesta es simple: nadie.</blockquote>

<p>Para empresas con código propietario, equipos de seguridad que analizan logs sensibles, o desarrolladores que simplemente valoran su privacidad, la IA local no es un lujo — es un requisito. Y en 2026, la barrera de entrada bajó a un comando: <code>ollama pull</code>.</p>

<p>La IA en la terminal no reemplaza los comandos que ya conoces — los <strong>amplifica</strong>. Un <code>grep</code> bien construido sigue siendo más rápido que cualquier LLM para buscar texto literal. Pero combinar <code>grep</code> + <code>llm</code> en un pipe te da lo mejor de ambos mundos: la velocidad de Unix y la comprensión del lenguaje. Esa es la terminal de 2026, y las herramientas de la sección de <a href="#" onclick="navigate('commands');return false;">Comandos</a> son su base.</p>`
    },
    en:{
      title:'Local AI in the Terminal: LLMs Without Cloud',
      excerpt:'ollama, aider and llm bring language models to your terminal without sending data to the cloud. How to run LLMs locally, integrate them with your command flow and keep your code private.',
      content:`
<p>In 2026, generative AI stopped being something that only happens in the browser. Your favorite models —Llama, Phi, Qwen— can run <strong>inside your terminal</strong>, without sending a single byte to the cloud. That means total privacy, zero per-token cost, and the ability to work offline. And the best part: they integrate with the same pipe and composition flow we saw in <a href="#" onclick="navigate('blog');return false;">the pipes article</a>.</p>

<h2>Why run AI locally</h2>
<div class="art-chart">
  <div class="bar-row"><span class="bar-label">Privacy</span><div class="bar-track"><div class="bar-fill" style="width:98%;background:#e09f3e"></div></div><span class="bar-val">Your data</span></div>
  <div class="bar-row"><span class="bar-label">Cost</span><div class="bar-track"><div class="bar-fill" style="width:95%;background:#3ec9a7"></div></div><span class="bar-val">0/token</span></div>
  <div class="bar-row"><span class="bar-label">Offline</span><div class="bar-track"><div class="bar-fill" style="width:90%;background:#e06c60"></div></div><span class="bar-val">No net</span></div>
  <div class="bar-row"><span class="bar-label">Latency</span><div class="bar-track"><div class="bar-fill" style="width:85%;background:#d4915e"></div></div><span class="bar-val">Instant</span></div>
  <div class="bar-row"><span class="bar-label">No rate limits</span><div class="bar-track"><div class="bar-fill" style="width:80%;background:#8cb369"></div></div><span class="bar-val">Unlimited</span></div>
</div>

<h2>ollama: the easiest runtime</h2>
<p><a href="https://github.com/ollama/ollama" target="_blank" rel="noopener">ollama</a> is to LLMs what Docker is to containers: a packager that hides complexity from you. You download a model with one command and run it with another. No Python, no CUDA toolchain, no compiling.</p>

<pre><code># Install (one line)
curl -fsSL https://ollama.com/install.sh | sh

# Download a small fast model
ollama pull llama3.2

# Run it interactively
ollama run llama3.2

# Generate text from a direct prompt
ollama run llama3.2 "explain what grep -rn does in one line"</code></pre>

<p>ollama exposes a local API at <code>localhost:11434</code>, so any tool that speaks HTTP can use your models: editors, scripts, other CLIs.</p>

<h2>llama.cpp: the engine underneath it all</h2>
<p>Under ollama (and almost the entire local ecosystem) is <a href="https://github.com/ggerganov/llama.cpp" target="_blank" rel="noopener">llama.cpp</a>: a C/C++ implementation that runs LLMs on CPU, GPU or both, without depending on PyTorch. Its key contribution was quantization — compressing 16-bit models to 4-bit so they fit in consumer RAM and remain useful.</p>

<blockquote>A 7B parameter model in 4-bit takes ~4 GB of RAM. It fits on a 4-year-old laptop.</blockquote>

<h2>llm: pipes with intelligence</h2>
<p><a href="https://github.com/simonw/llm" target="_blank" rel="noopener">llm</a> (by Simon Willison) is the piece that connects AI with the Unix philosophy. It's a CLI that takes text from stdin and returns text to stdout — meaning it integrates with pipes like any other command.</p>

<pre><code># Explain a log error
tail /var/log/syslog | llm "what does this error mean?"

# Review a git diff
git diff | llm "review this change and tell me if there are bugs"

# Generate a command and run it (carefully)
llm "command to find files modified today" | sh

# Summarize a long command's output
journalctl -u nginx --since "1 hour ago" | llm "summarize the problems"</code></pre>

<p>This is composition in its purest form: <code>llm</code> is just another filter in your pipeline, like <code>grep</code> or <code>awk</code>, but one that "understands" what flows through it.</p>

<h2>aider: AI pair programming</h2>
<p><a href="https://github.com/Aider-AI/aider" target="_blank" rel="noopener">aider</a> is a pair programmer that lives in your terminal. You launch it inside a git repo, describe a change in natural language, and it edits files, makes the commit with an auto-generated message, and shows you the diff to approve.</p>

<pre><code># Install
pip install aider-chat

# Launch inside a repo (uses your API key or local ollama)
aider --model ollama/llama3.2

# Inside aider:
&gt; add error handling to the fetch_user function in src/api.py
&gt; refactor database.py to use a connection pool
&gt; /commit</code></pre>

<p>aider can work with local models via ollama, so your source code never leaves your machine. For private or sensitive repos, this is non-negotiable.</p>

<h2>What hardware you need</h2>
<ul>
  <li><strong>7B parameters (Llama 3.2, Phi-3):</strong> 8 GB RAM. Runs on CPU, ~10 tokens/sec.</li>
  <li><strong>13B parameters:</strong> 16 GB RAM. CPU viable, better with GPU.</li>
  <li><strong>70B parameters:</strong> 48 GB RAM/VRAM. You need serious GPU (Mac Studio, server).</li>
</ul>

<p>The good news: 7B models in 2026 are better than 70B models from 2023. For terminal tasks —explaining commands, reviewing diffs, generating scripts— a local 7B is more than enough.</p>

<h2>Privacy: the real advantage</h2>
<blockquote>When you send your code to a cloud API, you don't know who sees it, where it's stored or for how long. When you run the model locally, the answer is simple: nobody.</blockquote>

<p>For companies with proprietary code, security teams analyzing sensitive logs, or developers who simply value their privacy, local AI isn't a luxury — it's a requirement. And in 2026, the entry barrier dropped to one command: <code>ollama pull</code>.</p>

<p>AI in the terminal doesn't replace the commands you already know — it <strong>amplifies</strong> them. A well-crafted <code>grep</code> is still faster than any LLM for searching literal text. But combining <code>grep</code> + <code>llm</code> in a pipe gives you the best of both worlds: Unix speed and language comprehension. That's the terminal of 2026, and the tools in the <a href="#" onclick="navigate('commands');return false;">Commands</a> section are its foundation.</p>`
    }
  }

];
