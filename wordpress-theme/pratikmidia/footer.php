<?php if (!defined('ABSPATH')) exit; $c = pratikmidia_config(); $wa = pratikmidia_whatsapp_url(); ?>
<footer class="pm-footer">
  <div class="container pm-footer-inner">
    <div>
      <div class="pm-footer-brands">
        <div class="b">
          <img src="<?php echo esc_url(pratikmidia_asset('pratikmidia-logo.jpg')); ?>" alt="PratikMídia Digital" style="width:28px;height:28px;border-radius:6px;object-fit:cover">
          <span class="t">Pratik<span class="accent">Mídia</span> Digital</span>
        </div>
        <div class="sep"></div>
        <div class="b">
          <img src="<?php echo esc_url(pratikmidia_asset('pratikbox-logo.png')); ?>" alt="PratikBox">
          <span class="sub">Uma empresa PratikBox</span>
        </div>
      </div>
      <p>TVs Indoor em comodato · uma linha de produto do grupo PratikBox.</p>
      <p><?php echo esc_html($c['phone_display']); ?> · <?php echo esc_html($c['region']); ?></p>
      <p class="copy">© <?php echo esc_html(date('Y')); ?> PratikMídia Digital. Todos os direitos reservados.</p>
    </div>
    <div class="pm-footer-links">
      <a href="#">Privacidade</a>
      <a href="#">Termos de Comodato</a>
      <a href="<?php echo esc_url($wa); ?>" target="_blank" rel="noopener" onclick="pmTrackWhatsApp('footer','Contato')">Contato</a>
    </div>
  </div>
</footer>
<?php wp_footer(); ?>
</body>
</html>