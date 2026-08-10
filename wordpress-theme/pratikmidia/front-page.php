<?php
if (!defined('ABSPATH')) exit;
get_header();
$wa = pratikmidia_whatsapp_url();
?>

<!-- HERO -->
<section class="pm-hero">
  <div class="container pm-hero-inner">
    <span class="pm-badge">TVs Indoor em Comodato</span>
    <h1 class="pm-h1">Instale TVs Indoor no seu espaço <em>sem custo</em></h1>
    <p class="pm-lead">
      Ofereça mais informação e comodidade aos seus clientes enquanto aguardam.
      Você divulga suas próprias comunicações e ainda ganha comissão sobre os
      patrocínios que rodam nas telas do seu local.
    </p>
    <div class="pm-hero-cta">
      <a class="pm-btn lg" href="<?php echo esc_url($wa); ?>" target="_blank" rel="noopener" onclick="pmTrackWhatsApp('hero','Quero instalar')">
        <svg class="ico" viewBox="0 0 24 24"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
        Quero instalar no meu espaço
      </a>
      <p class="pm-hero-note">
        <svg class="ico sm" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
        Instalação em Goiânia e RM · Gestão online em todo GO e DF
      </p>
    </div>
    <div class="pm-hero-img">
      <img src="<?php echo esc_url(pratikmidia_asset('hero-tv.jpg')); ?>" alt="Tela PratikMídia instalada em academia moderna" width="1280" height="720">
    </div>
  </div>
</section>

<!-- STATS -->
<section class="pm-stats">
  <div class="container pm-stats-grid">
    <div><span class="pm-stat-n">+200</span><span class="pm-stat-l">Pessoas/dia (fluxo varia conforme o tipo de local)</span></div>
    <div><span class="pm-stat-n">R$ 0,00</span><span class="pm-stat-l">Custo de instalação e manutenção</span></div>
    <div><span class="pm-stat-n">Até 15%</span><span class="pm-stat-l">Comissão sobre patrocínios que você indicar</span></div>
  </div>
</section>

<!-- COMO FUNCIONA -->
<section id="como-funciona" class="pm-section white">
  <div class="container">
    <div class="pm-section-head">
      <h2 class="pm-h2">Como funciona o modelo de parceria</h2>
      <div class="pm-underline"></div>
    </div>
    <div class="pm-steps">
      <div class="pm-step">
        <span class="pm-step-n">01</span>
        <h3>Instalação Gratuita</h3>
        <p>Cedemos o equipamento em regime de comodato. Você apenas disponibiliza o espaço, a energia e o Wi-Fi — nossa equipe cuida da instalação sem interferir na sua operação.</p>
      </div>
      <div class="pm-step">
        <span class="pm-step-n">02</span>
        <h3>Conteúdo &amp; Patrocínios</h3>
        <p>As telas exibem suas comunicações, conteúdos informativos e patrocínios de marcas que querem falar com o seu público — tudo gerenciado remotamente por nós.</p>
      </div>
      <div class="pm-step">
        <span class="pm-step-n">03</span>
        <h3>Comissão Recorrente</h3>
        <p>Você recebe 15% de comissão sobre patrocínios que indicar e 5% sobre os demais patrocínios veiculados no seu local. Sem manutenção, sem operação — você foca no atendimento.</p>
      </div>
    </div>
  </div>
</section>

<!-- PARA QUEM -->
<section id="para-quem" class="pm-section alt">
  <div class="container">
    <div class="pm-section-head center">
      <h2 class="pm-h2">Ideal para locais com alto volume de atenção</h2>
      <p style="color:var(--zinc-600);font-size:14px;margin:8px 0 0">Instalação presencial em Goiânia e RM. Como a gestão é 100% online, atendemos todo o Goiás e Distrito Federal.</p>
    </div>
    <div class="pm-cards">
      <div class="pm-card">
        <div class="pm-card-ico"><svg class="ico" viewBox="0 0 24 24"><path d="M6 4v16M18 4v16M4 8h4M4 16h4M16 8h4M16 16h4M9 12h6"/></svg></div>
        <h3>Academias</h3><p>Público qualificado com permanência superior a 60 minutos por visita.</p>
      </div>
      <div class="pm-card">
        <div class="pm-card-ico"><svg class="ico" viewBox="0 0 24 24"><path d="M11 2v6a5 5 0 0 0 10 0V2M8 15a5 5 0 0 0 10 0v-2"/><circle cx="20" cy="10" r="2"/></svg></div>
        <h3>Clínicas e Hospitais</h3><p>Sala de espera vira canal de comunicação e informação útil.</p>
      </div>
      <div class="pm-card">
        <div class="pm-card-ico"><svg class="ico" viewBox="0 0 24 24"><path d="M4 9a2 2 0 1 0 0 4v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3a2 2 0 1 0 0-4V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3zM9 4v16"/></svg></div>
        <h3>Lotéricas</h3><p>Público em espera constante e alto volume diário de atendimentos.</p>
      </div>
      <div class="pm-card">
        <div class="pm-card-ico"><svg class="ico" viewBox="0 0 24 24"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4H6zM3 6h18M16 10a4 4 0 1 1-8 0"/></svg></div>
        <h3>Condomínios e Shoppings</h3><p>A partir de 200 pessoas/dia, com comunicação segmentada por local.</p>
      </div>
    </div>
  </div>
</section>

<!-- BENEFICIOS -->
<section id="beneficios" class="pm-section white">
  <div class="container pm-split">
    <div class="pm-panel">
      <span class="eyebrow">Dono do Local</span>
      <h3>Rentabilize seu espaço sem esforço</h3>
      <ul class="pm-list">
        <?php foreach (array(
          'Divulgue suas próprias comunicações, promoções e avisos',
          '15% de comissão sobre patrocínios que você indicar',
          '5% de comissão sobre os demais patrocínios veiculados no local',
          'Exclusividade de segmento: não veiculamos concorrentes diretos',
          'Zero custo de equipamento, instalação e manutenção',
        ) as $b) : ?>
          <li><svg class="ico sm pm-check" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg><span><?php echo esc_html($b); ?></span></li>
        <?php endforeach; ?>
      </ul>
    </div>
    <div class="pm-panel dark">
      <span class="eyebrow">Marcas Patrocinadoras</span>
      <h3>Patrocine em ambientes de alta atenção</h3>
      <ul class="pm-list">
        <?php foreach (array(
          'Segmentação por perfil de local e região em GO e DF',
          'Alta lembrança de marca em telas premium',
          'Relatórios de veiculação mensais',
          'Formatos em vídeo e imagem, gestão 100% remota',
        ) as $b) : ?>
          <li><svg class="ico sm pm-check" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg><span><?php echo esc_html($b); ?></span></li>
        <?php endforeach; ?>
      </ul>
    </div>
  </div>
</section>

<!-- LEAD QUALIFICATION -->
<section class="pm-section" style="background:var(--zinc-50)">
  <div class="container" style="max-width:900px">
    <div class="pm-lead-box">
      <div style="flex:1">
        <h2>Seu local tem fluxo qualificado de clientes?</h2>
        <ul>
          <?php foreach (array(
            'Atendemos Goiânia, RM e DF · gestão online em todo GO e DF',
            'Custo zero de equipamento, instalação e manutenção',
            '15% de comissão em patrocínios indicados · 5% nos demais',
          ) as $i) : ?>
            <li><span class="dot">✓</span><?php echo esc_html($i); ?></li>
          <?php endforeach; ?>
        </ul>
        <a class="cta" href="<?php echo esc_url($wa); ?>" target="_blank" rel="noopener" onclick="pmTrackWhatsApp('lead_qualification','Verificar Viabilidade')">
          Verificar Viabilidade via WhatsApp
          <svg class="ico sm" viewBox="0 0 24 24"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
        </a>
      </div>
      <div class="pm-lead-img">
        <img src="<?php echo esc_url(pratikmidia_asset('signage.jpg')); ?>" alt="Tela de sinalização digital PratikMídia">
      </div>
    </div>
  </div>
</section>

<!-- FAQ -->
<section id="faq" class="pm-section white">
  <div class="container">
    <div class="pm-section-head">
      <h2 class="pm-h2">Perguntas frequentes</h2>
      <div class="pm-underline"></div>
    </div>
    <div class="pm-faq">
      <?php
      $faqs = array(
        array('q'=>'Preciso pagar alguma coisa para instalar?','a'=>'Não. O equipamento é cedido em comodato. Instalação, manutenção e gestão de conteúdo por nossa conta.'),
        array('q'=>'Vocês veiculam concorrentes do meu segmento no meu local?','a'=>'Não. Garantimos exclusividade de segmento: nenhum concorrente direto do seu negócio será veiculado nas telas instaladas no seu espaço.'),
        array('q'=>'Existe fluxo mínimo de pessoas para ter uma tela?','a'=>'Não há fluxo mínimo rígido. O que importa é o perfil do local (academia, clínica, hospital, condomínio, etc.). Para condomínios, por exemplo, trabalhamos a partir de 200 pessoas/dia.'),
        array('q'=>'Como funciona a comissão?','a'=>'Você recebe 15% sobre patrocínios que indicar e fecharem conosco, e 5% sobre os demais patrocínios veiculados nas telas do seu local. Pagamento recorrente enquanto o patrocínio rodar.'),
        array('q'=>'Em que regiões vocês atendem?','a'=>'Atendemos Goiânia, Região Metropolitana e Distrito Federal. A gestão das telas é 100% online.'),
        array('q'=>'Posso divulgar minhas próprias informações e promoções?','a'=>'Sim. Uma parte da grade é reservada para as comunicações do próprio local — avisos, novidades, promoções e conteúdo institucional.'),
      );
      foreach ($faqs as $f) : ?>
        <details>
          <summary><span><?php echo esc_html($f['q']); ?></span><span class="plus">+</span></summary>
          <p><?php echo esc_html($f['a']); ?></p>
        </details>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<?php get_footer(); ?>