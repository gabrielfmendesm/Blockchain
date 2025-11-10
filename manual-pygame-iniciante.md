# Manual de Iniciante - Pygame

## 📚 Índice
1. [Introdução](#introdução)
2. [Instalação](#instalação)
3. [Estrutura Básica](#estrutura-básica)
4. [Principais Módulos](#principais-módulos)
5. [Classes Fundamentais](#classes-fundamentais)
6. [Funções Essenciais](#funções-essenciais)
7. [Sistema de Eventos](#sistema-de-eventos)
8. [Trabalhando com Sprites](#trabalhando-com-sprites)
9. [Sons e Música](#sons-e-música)
10. [Exemplos Práticos](#exemplos-práticos)

---

## Introdução

**Pygame** é uma biblioteca Python para desenvolvimento de jogos 2D. Construída sobre a SDL (Simple DirectMedia Layer), oferece funcionalidades para gráficos, sons, entrada de usuário e muito mais.

### Características Principais:
- ✅ Multiplataforma (Windows, Linux, macOS)
- ✅ Fácil de aprender
- ✅ Comunidade ativa
- ✅ Ideal para jogos 2D e protótipos

---

## Instalação

```bash
# Instalação via pip
pip install pygame

# Verificar instalação
python -m pygame.examples.aliens
```

---

## Estrutura Básica

Todo jogo Pygame segue uma estrutura similar:

```python
import pygame
import sys

# Inicialização
pygame.init()

# Configurações da tela
LARGURA = 800
ALTURA = 600
tela = pygame.display.set_mode((LARGURA, ALTURA))
pygame.display.set_caption("Meu Primeiro Jogo")

# Relógio para controlar FPS
relogio = pygame.time.Clock()

# Loop principal do jogo
rodando = True
while rodando:
    # 1. Processar eventos
    for evento in pygame.event.get():
        if evento.type == pygame.QUIT:
            rodando = False
    
    # 2. Atualizar lógica do jogo
    # (movimentos, colisões, etc.)
    
    # 3. Desenhar na tela
    tela.fill((0, 0, 0))  # Limpar tela com preto
    # Desenhar objetos aqui
    
    # 4. Atualizar display
    pygame.display.flip()
    
    # 5. Controlar FPS
    relogio.tick(60)  # 60 FPS

# Finalizar
pygame.quit()
sys.exit()
```

---

## Principais Módulos

### 1. **pygame.display**
Gerencia a janela e a tela do jogo.

```python
# Criar janela
tela = pygame.display.set_mode((800, 600))

# Tela cheia
tela = pygame.display.set_mode((0, 0), pygame.FULLSCREEN)

# Título da janela
pygame.display.set_caption("Título do Jogo")

# Ícone da janela
icone = pygame.image.load("icone.png")
pygame.display.set_icon(icone)

# Atualizar tela
pygame.display.flip()  # Atualiza tela inteira
pygame.display.update()  # Atualiza áreas específicas
```

### 2. **pygame.event**
Gerencia eventos (teclado, mouse, etc.).

```python
# Obter todos os eventos
for evento in pygame.event.get():
    if evento.type == pygame.QUIT:
        # Fechar janela
        pass
    elif evento.type == pygame.KEYDOWN:
        # Tecla pressionada
        if evento.key == pygame.K_SPACE:
            print("Espaço pressionado!")
    elif evento.type == pygame.MOUSEBUTTONDOWN:
        # Clique do mouse
        x, y = evento.pos
        print(f"Clique em ({x}, {y})")
```

### 3. **pygame.draw**
Desenha formas geométricas.

```python
# Retângulo
pygame.draw.rect(tela, (255, 0, 0), (x, y, largura, altura))

# Círculo
pygame.draw.circle(tela, (0, 255, 0), (centro_x, centro_y), raio)

# Linha
pygame.draw.line(tela, (0, 0, 255), (x1, y1), (x2, y2), espessura)

# Polígono
pontos = [(100, 100), (200, 150), (150, 250)]
pygame.draw.polygon(tela, (255, 255, 0), pontos)

# Elipse
pygame.draw.ellipse(tela, (255, 0, 255), (x, y, largura, altura))
```

### 4. **pygame.image**
Carrega e manipula imagens.

```python
# Carregar imagem
imagem = pygame.image.load("sprite.png")

# Converter para melhor performance
imagem = imagem.convert()
imagem_alpha = imagem.convert_alpha()  # Com transparência

# Redimensionar
imagem = pygame.transform.scale(imagem, (nova_largura, nova_altura))

# Rotacionar
imagem_rotacionada = pygame.transform.rotate(imagem, angulo)

# Espelhar
imagem_espelhada = pygame.transform.flip(imagem, True, False)  # horizontal, vertical
```

### 5. **pygame.font**
Renderiza texto.

```python
# Criar fonte
fonte = pygame.font.Font(None, 36)  # Fonte padrão, tamanho 36
fonte_custom = pygame.font.Font("arial.ttf", 24)

# Renderizar texto
texto = fonte.render("Olá, Pygame!", True, (255, 255, 255))

# Desenhar texto
tela.blit(texto, (x, y))
```

### 6. **pygame.mixer**
Gerencia sons e música.

```python
# Inicializar mixer
pygame.mixer.init()

# Música de fundo
pygame.mixer.music.load("musica.mp3")
pygame.mixer.music.play(-1)  # -1 = loop infinito
pygame.mixer.music.stop()
pygame.mixer.music.pause()
pygame.mixer.music.unpause()
pygame.mixer.music.set_volume(0.5)  # 0.0 a 1.0

# Efeitos sonoros
som = pygame.mixer.Sound("efeito.wav")
som.play()
som.set_volume(0.7)
```

### 7. **pygame.time**
Controla tempo e FPS.

```python
# Criar relógio
relogio = pygame.time.Clock()

# Controlar FPS
relogio.tick(60)  # Limita a 60 FPS

# Obter tempo decorrido
delta_time = relogio.get_time()  # Milissegundos desde último tick

# Esperar
pygame.time.wait(1000)  # Espera 1000ms (1 segundo)
pygame.time.delay(500)  # Espera 500ms
```

---

## Classes Fundamentais

### 1. **pygame.Rect**
Representa retângulos (útil para colisões e posicionamento).

```python
# Criar retângulo
ret = pygame.Rect(x, y, largura, altura)

# Propriedades úteis
ret.x, ret.y          # Posição superior esquerda
ret.centerx, ret.centery  # Centro
ret.top, ret.bottom   # Topo e base
ret.left, ret.right   # Esquerda e direita
ret.width, ret.height # Dimensões

# Métodos úteis
ret.move(dx, dy)      # Move retângulo
ret.inflate(dx, dy)   # Aumenta/diminui tamanho
ret.colliderect(outro_ret)  # Verifica colisão
ret.collidepoint(x, y)      # Verifica se ponto está dentro
```

### 2. **pygame.Surface**
Representa uma imagem ou área de desenho.

```python
# Criar surface
superficie = pygame.Surface((largura, altura))

# Surface com transparência
superficie = pygame.Surface((largura, altura), pygame.SRCALPHA)

# Preencher com cor
superficie.fill((255, 0, 0))

# Desenhar uma surface em outra
tela.blit(superficie, (x, y))

# Obter retângulo da surface
ret = superficie.get_rect()
ret.center = (400, 300)  # Centralizar
```

### 3. **pygame.sprite.Sprite**
Classe base para criar objetos do jogo.

```python
class Jogador(pygame.sprite.Sprite):
    def __init__(self):
        super().__init__()
        # Imagem do sprite
        self.image = pygame.Surface((50, 50))
        self.image.fill((255, 0, 0))
        # Retângulo para posição e colisão
        self.rect = self.image.get_rect()
        self.rect.center = (400, 300)
        # Velocidade
        self.velocidade = 5
    
    def update(self):
        # Atualizar lógica do sprite
        teclas = pygame.key.get_pressed()
        if teclas[pygame.K_LEFT]:
            self.rect.x -= self.velocidade
        if teclas[pygame.K_RIGHT]:
            self.rect.x += self.velocidade
        if teclas[pygame.K_UP]:
            self.rect.y -= self.velocidade
        if teclas[pygame.K_DOWN]:
            self.rect.y += self.velocidade

# Usar sprite
jogador = Jogador()
todos_sprites = pygame.sprite.Group()
todos_sprites.add(jogador)

# No loop do jogo
todos_sprites.update()
todos_sprites.draw(tela)
```

### 4. **pygame.sprite.Group**
Gerencia grupos de sprites.

```python
# Criar grupo
todos_sprites = pygame.sprite.Group()
inimigos = pygame.sprite.Group()

# Adicionar sprites
todos_sprites.add(jogador)
todos_sprites.add(inimigo1, inimigo2)

# Atualizar todos
todos_sprites.update()

# Desenhar todos
todos_sprites.draw(tela)

# Detectar colisões
colisoes = pygame.sprite.spritecollide(jogador, inimigos, False)
# False = não remove sprites colididos
# True = remove sprites colididos

# Colisão entre grupos
pygame.sprite.groupcollide(grupo1, grupo2, False, False)
```

---

## Funções Essenciais

### Entrada do Usuário

```python
# Teclado - Estado atual
teclas = pygame.key.get_pressed()
if teclas[pygame.K_SPACE]:
    print("Espaço está pressionado")

# Mouse - Posição
x, y = pygame.mouse.get_pos()

# Mouse - Botões
botoes = pygame.mouse.get_pressed()
if botoes[0]:  # Botão esquerdo
    print("Clique esquerdo")
if botoes[2]:  # Botão direito
    print("Clique direito")
```

### Cores

```python
# Formato RGB (Red, Green, Blue)
PRETO = (0, 0, 0)
BRANCO = (255, 255, 255)
VERMELHO = (255, 0, 0)
VERDE = (0, 255, 0)
AZUL = (0, 0, 255)
AMARELO = (255, 255, 0)
CIANO = (0, 255, 255)
MAGENTA = (255, 0, 255)

# Com transparência (RGBA)
VERMELHO_TRANSPARENTE = (255, 0, 0, 128)  # 128 = 50% transparente
```

---

## Sistema de Eventos

### Tipos de Eventos Principais

```python
for evento in pygame.event.get():
    # Fechar janela
    if evento.type == pygame.QUIT:
        rodando = False
    
    # Tecla pressionada
    elif evento.type == pygame.KEYDOWN:
        if evento.key == pygame.K_ESCAPE:
            rodando = False
        elif evento.key == pygame.K_SPACE:
            pular()
    
    # Tecla solta
    elif evento.type == pygame.KEYUP:
        if evento.key == pygame.K_LEFT:
            parar_movimento()
    
    # Mouse pressionado
    elif evento.type == pygame.MOUSEBUTTONDOWN:
        if evento.button == 1:  # Botão esquerdo
            x, y = evento.pos
            atirar(x, y)
    
    # Mouse solto
    elif evento.type == pygame.MOUSEBUTTONUP:
        pass
    
    # Mouse movendo
    elif evento.type == pygame.MOUSEMOTION:
        x, y = evento.pos
        rel_x, rel_y = evento.rel  # Movimento relativo
```

### Constantes de Teclas Comuns

```python
pygame.K_a, pygame.K_b, ..., pygame.K_z  # Letras
pygame.K_0, pygame.K_1, ..., pygame.K_9  # Números
pygame.K_SPACE      # Espaço
pygame.K_RETURN     # Enter
pygame.K_ESCAPE     # Esc
pygame.K_UP         # Seta para cima
pygame.K_DOWN       # Seta para baixo
pygame.K_LEFT       # Seta para esquerda
pygame.K_RIGHT      # Seta para direita
pygame.K_LSHIFT     # Shift esquerdo
pygame.K_RSHIFT     # Shift direito
pygame.K_LCTRL      # Ctrl esquerdo
pygame.K_RCTRL      # Ctrl direito
```

---

## Trabalhando com Sprites

### Sistema Completo de Sprites

```python
import pygame
import random

class Jogador(pygame.sprite.Sprite):
    def __init__(self):
        super().__init__()
        self.image = pygame.Surface((50, 50))
        self.image.fill((0, 255, 0))
        self.rect = self.image.get_rect()
        self.rect.center = (400, 500)
        self.velocidade = 5
        self.vida = 100
    
    def update(self):
        teclas = pygame.key.get_pressed()
        if teclas[pygame.K_LEFT] and self.rect.left > 0:
            self.rect.x -= self.velocidade
        if teclas[pygame.K_RIGHT] and self.rect.right < 800:
            self.rect.x += self.velocidade

class Inimigo(pygame.sprite.Sprite):
    def __init__(self):
        super().__init__()
        self.image = pygame.Surface((40, 40))
        self.image.fill((255, 0, 0))
        self.rect = self.image.get_rect()
        self.rect.x = random.randint(0, 760)
        self.rect.y = random.randint(-100, -40)
        self.velocidade = random.randint(1, 3)
    
    def update(self):
        self.rect.y += self.velocidade
        if self.rect.top > 600:
            self.rect.x = random.randint(0, 760)
            self.rect.y = random.randint(-100, -40)
            self.velocidade = random.randint(1, 3)

class Projetil(pygame.sprite.Sprite):
    def __init__(self, x, y):
        super().__init__()
        self.image = pygame.Surface((5, 10))
        self.image.fill((255, 255, 0))
        self.rect = self.image.get_rect()
        self.rect.centerx = x
        self.rect.bottom = y
        self.velocidade = -10
    
    def update(self):
        self.rect.y += self.velocidade
        if self.rect.bottom < 0:
            self.kill()  # Remove sprite do grupo

# Uso
jogador = Jogador()
todos_sprites = pygame.sprite.Group()
inimigos = pygame.sprite.Group()
projeteis = pygame.sprite.Group()

todos_sprites.add(jogador)

for i in range(5):
    inimigo = Inimigo()
    todos_sprites.add(inimigo)
    inimigos.add(inimigo)

# No loop do jogo
todos_sprites.update()

# Detectar colisões
colisoes = pygame.sprite.groupcollide(projeteis, inimigos, True, True)
```

---

## Sons e Música

### Sistema Completo de Áudio

```python
# Inicializar
pygame.mixer.init(frequency=22050, size=-16, channels=2, buffer=512)

# Música de fundo
pygame.mixer.music.load("musica_fundo.mp3")
pygame.mixer.music.set_volume(0.3)
pygame.mixer.music.play(-1)  # Loop infinito

# Efeitos sonoros
som_pulo = pygame.mixer.Sound("pulo.wav")
som_explosao = pygame.mixer.Sound("explosao.wav")
som_moeda = pygame.mixer.Sound("moeda.wav")

# Tocar sons
som_pulo.play()
som_explosao.play()

# Controlar volume individual
som_pulo.set_volume(0.5)

# Parar todos os sons
pygame.mixer.stop()

# Verificar se música está tocando
if pygame.mixer.music.get_busy():
    print("Música tocando")
```

---

## Exemplos Práticos

### Exemplo 1: Jogo Simples - Pegar Objetos

```python
import pygame
import random
import sys

pygame.init()

# Configurações
LARGURA = 800
ALTURA = 600
FPS = 60

# Cores
BRANCO = (255, 255, 255)
PRETO = (0, 0, 0)
VERMELHO = (255, 0, 0)
VERDE = (0, 255, 0)
AZUL = (0, 0, 255)

# Tela
tela = pygame.display.set_mode((LARGURA, ALTURA))
pygame.display.set_caption("Pegar Objetos")
relogio = pygame.time.Clock()

# Jogador
jogador_pos = [LARGURA // 2, ALTURA - 50]
jogador_tamanho = 50
jogador_velocidade = 7

# Objetos caindo
objetos = []
tamanho_objeto = 30
velocidade_objeto = 5

# Pontuação
pontos = 0
fonte = pygame.font.Font(None, 36)

def criar_objeto():
    x = random.randint(0, LARGURA - tamanho_objeto)
    return [x, 0]

def desenhar_jogador():
    pygame.draw.rect(tela, VERDE, 
                     (jogador_pos[0], jogador_pos[1], 
                      jogador_tamanho, jogador_tamanho))

def desenhar_objetos():
    for obj in objetos:
        pygame.draw.rect(tela, VERMELHO, 
                         (obj[0], obj[1], 
                          tamanho_objeto, tamanho_objeto))

def atualizar_objetos():
    global pontos
    for obj in objetos[:]:
        obj[1] += velocidade_objeto
        
        # Verificar colisão
        if (jogador_pos[0] < obj[0] + tamanho_objeto and
            jogador_pos[0] + jogador_tamanho > obj[0] and
            jogador_pos[1] < obj[1] + tamanho_objeto and
            jogador_pos[1] + jogador_tamanho > obj[1]):
            objetos.remove(obj)
            pontos += 1
        
        # Remover se saiu da tela
        elif obj[1] > ALTURA:
            objetos.remove(obj)

def mostrar_pontuacao():
    texto = fonte.render(f"Pontos: {pontos}", True, BRANCO)
    tela.blit(texto, (10, 10))

# Loop principal
rodando = True
contador_frames = 0

while rodando:
    relogio.tick(FPS)
    
    # Eventos
    for evento in pygame.event.get():
        if evento.type == pygame.QUIT:
            rodando = False
    
    # Movimento do jogador
    teclas = pygame.key.get_pressed()
    if teclas[pygame.K_LEFT] and jogador_pos[0] > 0:
        jogador_pos[0] -= jogador_velocidade
    if teclas[pygame.K_RIGHT] and jogador_pos[0] < LARGURA - jogador_tamanho:
        jogador_pos[0] += jogador_velocidade
    
    # Criar novos objetos
    contador_frames += 1
    if contador_frames % 30 == 0:  # A cada 30 frames
        objetos.append(criar_objeto())
    
    # Atualizar
    atualizar_objetos()
    
    # Desenhar
    tela.fill(PRETO)
    desenhar_jogador()
    desenhar_objetos()
    mostrar_pontuacao()
    
    pygame.display.flip()

pygame.quit()
sys.exit()
```

### Exemplo 2: Animação de Sprite

```python
import pygame
import sys

pygame.init()

tela = pygame.display.set_mode((800, 600))
pygame.display.set_caption("Animação de Sprite")
relogio = pygame.time.Clock()

class PersonagemAnimado(pygame.sprite.Sprite):
    def __init__(self):
        super().__init__()
        # Criar frames de animação (simulando com cores)
        self.frames = []
        cores = [(255, 0, 0), (0, 255, 0), (0, 0, 255), (255, 255, 0)]
        for cor in cores:
            frame = pygame.Surface((50, 50))
            frame.fill(cor)
            self.frames.append(frame)
        
        self.frame_atual = 0
        self.image = self.frames[self.frame_atual]
        self.rect = self.image.get_rect()
        self.rect.center = (400, 300)
        
        self.contador_animacao = 0
        self.velocidade_animacao = 10  # Frames entre mudanças
    
    def update(self):
        # Atualizar animação
        self.contador_animacao += 1
        if self.contador_animacao >= self.velocidade_animacao:
            self.contador_animacao = 0
            self.frame_atual = (self.frame_atual + 1) % len(self.frames)
            self.image = self.frames[self.frame_atual]
        
        # Movimento
        teclas = pygame.key.get_pressed()
        if teclas[pygame.K_LEFT]:
            self.rect.x -= 5
        if teclas[pygame.K_RIGHT]:
            self.rect.x += 5
        if teclas[pygame.K_UP]:
            self.rect.y -= 5
        if teclas[pygame.K_DOWN]:
            self.rect.y += 5

personagem = PersonagemAnimado()
todos_sprites = pygame.sprite.Group()
todos_sprites.add(personagem)

rodando = True
while rodando:
    relogio.tick(60)
    
    for evento in pygame.event.get():
        if evento.type == pygame.QUIT:
            rodando = False
    
    todos_sprites.update()
    
    tela.fill((0, 0, 0))
    todos_sprites.draw(tela)
    
    pygame.display.flip()

pygame.quit()
sys.exit()
```

### Exemplo 3: Menu Simples

```python
import pygame
import sys

pygame.init()

LARGURA = 800
ALTURA = 600
tela = pygame.display.set_mode((LARGURA, ALTURA))
pygame.display.set_caption("Menu Simples")

# Cores
BRANCO = (255, 255, 255)
PRETO = (0, 0, 0)
CINZA = (128, 128, 128)
VERDE = (0, 255, 0)

# Fontes
fonte_titulo = pygame.font.Font(None, 72)
fonte_opcao = pygame.font.Font(None, 48)

class Botao:
    def __init__(self, x, y, largura, altura, texto, cor, cor_hover):
        self.rect = pygame.Rect(x, y, largura, altura)
        self.texto = texto
        self.cor = cor
        self.cor_hover = cor_hover
        self.cor_atual = cor
    
    def desenhar(self, tela):
        pygame.draw.rect(tela, self.cor_atual, self.rect)
        pygame.draw.rect(tela, BRANCO, self.rect, 3)
        
        texto_surface = fonte_opcao.render(self.texto, True, BRANCO)
        texto_rect = texto_surface.get_rect(center=self.rect.center)
        tela.blit(texto_surface, texto_rect)
    
    def verificar_hover(self, pos_mouse):
        if self.rect.collidepoint(pos_mouse):
            self.cor_atual = self.cor_hover
            return True
        else:
            self.cor_atual = self.cor
            return False
    
    def verificar_clique(self, pos_mouse):
        return self.rect.collidepoint(pos_mouse)

def menu_principal():
    # Criar botões
    botao_jogar = Botao(250, 200, 300, 80, "JOGAR", CINZA, VERDE)
    botao_opcoes = Botao(250, 320, 300, 80, "OPÇÕES", CINZA, VERDE)
    botao_sair = Botao(250, 440, 300, 80, "SAIR", CINZA, VERDE)
    
    botoes = [botao_jogar, botao_opcoes, botao_sair]
    
    relogio = pygame.time.Clock()
    rodando = True
    
    while rodando:
        pos_mouse = pygame.mouse.get_pos()
        
        for evento in pygame.event.get():
            if evento.type == pygame.QUIT:
                return "sair"
            
            if evento.type == pygame.MOUSEBUTTONDOWN:
                if botao_jogar.verificar_clique(pos_mouse):
                    return "jogar"
                elif botao_opcoes.verificar_clique(pos_mouse):
                    return "opcoes"
                elif botao_sair.verificar_clique(pos_mouse):
                    return "sair"
        
        # Atualizar hover
        for botao in botoes:
            botao.verificar_hover(pos_mouse)
        
        # Desenhar
        tela.fill(PRETO)
        
        # Título
        titulo = fonte_titulo.render("MEU JOGO", True, BRANCO)
        titulo_rect = titulo.get_rect(center=(LARGURA // 2, 100))
        tela.blit(titulo, titulo_rect)
        
        # Botões
        for botao in botoes:
            botao.desenhar(tela)
        
        pygame.display.flip()
        relogio.tick(60)
    
    return "sair"

# Executar menu
resultado = menu_principal()
print(f"Opção selecionada: {resultado}")

pygame.quit()
sys.exit()
```

---

## 🎯 Dicas e Boas Práticas

### 1. **Organização de Código**
```python
# Separar em arquivos
# main.py - Loop principal
# config.py - Constantes e configurações
# sprites.py - Classes de sprites
# utils.py - Funções auxiliares
```

### 2. **Performance**
```python
# Usar convert() em imagens
imagem = pygame.image.load("sprite.png").convert_alpha()

# Limitar FPS
relogio.tick(60)

# Usar dirty sprites para atualização parcial
pygame.sprite.RenderUpdates()
```

### 3. **Colisões Eficientes**
```python
# Usar máscaras para colisão pixel-perfect
mascara1 = pygame.mask.from_surface(sprite1.image)
mascara2 = pygame.mask.from_surface(sprite2.image)
offset = (sprite2.rect.x - sprite1.rect.x, sprite2.rect.y - sprite1.rect.y)
if mascara1.overlap(mascara2, offset):
    print("Colisão!")
```

### 4. **Delta Time**
```python
# Para movimento independente de FPS
delta_time = relogio.tick(60) / 1000.0  # Segundos
velocidade = 100  # pixels por segundo
posicao_x += velocidade * delta_time
```

### 5. **Estados do Jogo**
```python
class EstadoJogo:
    MENU = 0
    JOGANDO = 1
    PAUSADO = 2
    GAME_OVER = 3

estado_atual = EstadoJogo.MENU

# No loop principal
if estado_atual == EstadoJogo.MENU:
    # Lógica do menu
    pass
elif estado_atual == EstadoJogo.JOGANDO:
    # Lógica do jogo
    pass
```

---

## 📖 Recursos Adicionais

### Documentação Oficial
- [pygame.org](https://www.pygame.org/docs/)

### Tutoriais Recomendados
- Pygame Zero (versão simplificada para iniciantes)
- Real Python - Pygame Tutorial
- Tech With Tim - Pygame Series

### Comunidade
- Reddit: r/pygame
- Discord: Pygame Community Server
- Stack Overflow: tag [pygame]

---

## 🚀 Próximos Passos

1. **Pratique os exemplos** deste manual
2. **Crie um jogo simples** (Pong, Snake, Flappy Bird)
3. **Estude projetos open-source** no GitHub
4. **Participe da comunidade** Pygame
5. **Experimente com física** (Pymunk)
6. **Adicione IA** aos seus jogos

---

## ⚠️ Problemas Comuns

### Erro: "pygame.error: No available video device"
```bash
# Linux: Instalar dependências
sudo apt-get install python3-dev python3-pygame
```

### Imagens não carregam
```python
# Usar caminho absoluto ou relativo correto
import os
caminho = os.path.join("assets", "sprite.png")
imagem = pygame.image.load(caminho)
```

### Jogo muito lento
```python
# Verificar FPS
print(relogio.get_fps())

# Otimizar: usar convert(), limitar sprites, etc.
```

---

**Boa sorte com seus projetos em Pygame! 🎮**
