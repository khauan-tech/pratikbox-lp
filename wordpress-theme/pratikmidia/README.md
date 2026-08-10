# PratikMídia Digital — Tema WordPress

Tema self-hosted que replica a landing page PratikMídia Digital (TVs Indoor em comodato, foco em Goiânia, RM e DF).

## Instalação

1. Compacte a pasta `pratikmidia/` em um `.zip` (ou use o `pratikmidia-theme.zip` já pronto).
2. No admin do WordPress, vá em **Aparência → Temas → Adicionar novo → Enviar tema** e envie o `.zip`.
3. Ative o tema.
4. Vá em **Configurações → Links permanentes** e salve (garante URLs bonitas).

## Assets obrigatórios

Suba as imagens em `wp-content/themes/pratikmidia/assets/` com estes nomes exatos:

- `pratikmidia-logo.jpg` — logo colorido PratikMídia Digital (header e rodapé)
- `pratikbox-logo.png` — logo PratikBox (rodapé, "Uma empresa PratikBox")
- `hero-tv.jpg` — imagem principal do hero
- `signage.jpg` — imagem vertical do bloco "Verificar Viabilidade"

Você pode baixá-las do projeto Lovable original.

## Configuração (WhatsApp, GA4, Pixel)

Edite `functions.php`, função `pratikmidia_config()`:

```php
return array(
    'whatsapp_number' => '5562994348269',
    'whatsapp_text'   => 'Olá, quero saber mais sobre a PratikMídia',
    'phone_display'   => '(62) 99434-8269',
    'region'          => 'Goiânia, RM e DF',
    'ga4_id'          => 'G-XXXXXXXXXX',    // '' desativa
    'meta_pixel_id'   => '123456789012345', // '' desativa
);
```

## Página inicial

O tema usa `front-page.php` como landing única — basta ativar, sem criar página no admin.

## Tracking

Cada CTA de WhatsApp chama `pmTrackWhatsApp(section, label)` disparando:

- GA4: `whatsapp_click` e `generate_lead` (com `section`, `cta_label`)
- Meta Pixel: `Lead` e evento customizado `WhatsAppClick`

Seções rastreadas: `nav`, `hero`, `lead_qualification`, `footer`.

## Estrutura

```
pratikmidia/
├── style.css
├── functions.php
├── header.php
├── footer.php
├── front-page.php
├── index.php
└── assets/
```