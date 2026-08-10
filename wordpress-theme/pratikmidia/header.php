<?php if (!defined('ABSPATH')) exit; $wa = pratikmidia_whatsapp_url(); ?>
<!doctype html>
<html <?php language_attributes(); ?>>
<head>
  <meta charset="<?php bloginfo('charset'); ?>">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="PratikMídia Digital — TVs Indoor em comodato para academias, clínicas, lotéricas, condomínios e shoppings em Goiânia, RM e DF.">
  <meta property="og:title" content="PratikMídia Digital — TVs Indoor em comodato">
  <meta property="og:description" content="Instale TVs no seu espaço sem custo. Divulgue suas comunicações e ganhe comissão sobre patrocínios.">
  <meta property="og:type" content="website">
  <meta name="twitter:card" content="summary_large_image">
  <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>

<nav class="pm-nav">
  <div class="container pm-nav-inner">
    <a class="pm-brand" href="<?php echo esc_url(home_url('/')); ?>">
      <img src="<?php echo esc_url(pratikmidia_asset('pratikmidia-logo.jpg')); ?>" alt="PratikMídia Digital">
      <span>Pratik<span class="accent">Mídia</span></span>
    </a>
    <div class="pm-nav-links">
      <a href="#como-funciona">Como funciona</a>
      <a href="#para-quem">Para quem</a>
      <a href="#beneficios">Benefícios</a>
      <a href="#faq">Perguntas</a>
    </div>
    <a class="pm-btn" href="<?php echo esc_url($wa); ?>" target="_blank" rel="noopener" onclick="pmTrackWhatsApp('nav','Falar com Consultor')">
      <svg class="ico sm" viewBox="0 0 24 24"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
      Falar com Consultor
    </a>
  </div>
</nav>