# Página de links (Nickolas Berg)

Página estática estilo Linktree. Site em `public/`, publicado no Cloudflare Pages (saída `public`, sem build).

## Imagem de Story (`public/img/story.jpg`)
Usada pelo botão Compartilhar. A fonte é `story/story.html` (não publicada). Pra regerar:
1. `msedge --headless --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --virtual-time-budget=5000 --window-size=1080,1920 --screenshot=story.png file:///<caminho>/story/story.html`
2. Converter pra JPG qualidade ~78 (Pillow): `Image.open('story.png').convert('RGB').save('public/img/story.jpg', quality=78, optimize=True, progressive=True)`
