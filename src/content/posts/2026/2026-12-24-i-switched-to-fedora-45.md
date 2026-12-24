---
title: "I Switched to Fedora 45"
subtitle: ""
description: "I decided to move away from Linux Mint and am happily running Fedora now."
date: '2026-12-24T12:28:00.000Z'
permalink: /posts/2026/i-switched-to-fedora-45/index.html
rss_only: false
pinned: false
spoilers: false
relatedPosts: [
  { title: 'Linux Distro Hopping', url: '/posts/2026/linux-distro-hopping/', date: '7/8/2026' },
  { title: 'Linux as a Hedge Against Monitoring', url: '/posts/2026/linux-as-a-hedge-against-monitoring/', date: '7/3/2026' },
  { title: 'Gaming on Linux', url: '/posts/2026/gaming-on-linux/', date: '6/30/2026' },  
  { title: 'Linux as a Daily Driver', url: '/posts/2025/12/23/linux-as-a-daily-driver/', date: '12/23/2025' },
]
tags:
  - Linux
  - Fedora
  - Linux Mint
  - Operating Systems
  - Open Source
---
I know I earlier [talked about distro-hopping and saying I wouldn't](https://kpwags.com/posts/2026/linux-distro-hopping/). Well, that was then, and this is now. I'm the operator of my computer and can decide what Linux distribution I'm running. Now that that's settled, some thoughts.
<!-- excerpt -->

I had been running Linux Mint for a while, and I'll be honest, I was also getting itchy to see what else was out there. I was debating between Fedora and Arch. I had tried to get Arch running on VirtualBox, but was having issues with it and spent more time trying to figure out what I needed to do to fix it than I felt it was worth (I think I needed to reconfigure my BIOS configuration).

I booted up a Fedora live USB stick and played around with it, though I was definitely having some graphical issues as the screen was flickering quite a bit. You'd think that would've scared me off, but after a bit of searching, the results made me feel like it was tied to the live image not playing nice with my video card rather than a real issue. I pulled the trigger, wiped the hard drive, and installed Fedora 45.

Sure enough, once I did that and rebooted after the install, the graphics worked as one would expect. Not a great thing if you're trying to attract non-technical users, but something someone with some knowledge of Linux can work through. I spent that evening fighting to get the official Nvidia drivers to work. After about an hour and a half trying, and failing to do so, I found out that my 10 year old card needed the *old* Nvidia drivers. Oof...my computer is ancient. Truth be told my computer isn't super old, but my graphics card was not upgraded when I rebuilt my PC in 2021. I got the older Nvidia drivers installed, and things started working smoothly.

I went with the [KDE Plasma Edition](https://fedoraproject.org/kde/) of Fedora. I've tended to go Gnome more often that not (although I've been using Cinnamon with Linux Mint), but I'd been hearing good things about KDE and decided to take the plunge. I'm still getting used to it somewhat, but I'm starting to feel at home.

I was able to get my dev environments up and running, although I haven't yet tried getting my latest .NET side project to run. I have confirmed Rider is working and the latest .NET 11 SDK is available. I'm planning on spending some time with that over the holiday so we'll soon see where things stand there. The fact that I was able to get my blog up and running as well as my data repository is good, though they're both relatively simple projects from a dependency side.

The only thing I hadn't tried was the gaming side of things. I had been wavering as to what I wanted to do about it, and I decided to bite the bullet and upgrade the video card. I ended up getting an RTX 5070 and doubled the RAM to 64GB. I *hate* how expensive it's gotten. But either way, I was able to get Battle.net installed and got WoW: Forever installed.

The installation of Starting up Battle.net and WoW ended up being much smoother than it was on Linux Mint. I remember running into some issues on Mint, and while I was eventually able to get it going, it took a few attempts and some troubleshooting. On Fedora, I pressed a few buttons in Lutris, and boom, Battle.net was installed. I logged in, and in a few more clicks, so was WoW: Forever. You'd almost forget you were installing it on an unsupported operating system (C'mon Blizzard...just support Linux already). The game has been running incredible smoothly.

I'm actually curious how well other PC games I've been wanting to play run on Fedora. Steam of course supports Linux. [GOG is also planning Linux support](https://www.gamingonlinux.com/2026/07/gog-confirm-they-are-working-towards-gog-galaxy-on-linux/) which would also be awesome. Gaming was the last holdout for me, and I would love nothing more than to wipe Windows off my computer all together. 

Realistically I might keep it around just to have in some of the odd cases I run into, but to never have to go into it would be fantastic. There's also the chance I might just try to go the virtual machine route.

Either way, I'm now running Fedora, and am trying to make it my go-to operating system. So far, it's been rock solid with everything I am trying to do. We'll see if I do indeed stick with it and avoid the distro-hopping this time around.