<?php
/**
 * PratikMidia Digital theme functions.
 */

if (!defined('ABSPATH')) exit;

/**
 * Editable configuration.
 * Change WhatsApp number, GA4 and Meta Pixel IDs here.
 */
function pratikmidia_config() {
    return array(
        'whatsapp_number' => '5562994348269', // digits only, com DDI
        'whatsapp_text'   => 'Olá, quero saber mais sobre a PratikMídia',
        'phone_display'   => '(62) 99434-8269',
        'region'          => 'Goiânia, RM e DF',
        'ga4_id'          => '', // ex: 'G-XXXXXXXXXX'
        'meta_pixel_id'   => '', // ex: '123456789012345'
    );
}

function pratikmidia_whatsapp_url() {
    $c = pratikmidia_config();
    return 'https://wa.me/' . $c['whatsapp_number'] . '?text=' . rawurlencode($c['whatsapp_text']);
}

function pratikmidia_setup() {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('html5', array('search-form','gallery','caption','style','script'));
    register_nav_menus(array('primary' => 'Menu principal'));
}
add_action('after_setup_theme', 'pratikmidia_setup');

function pratikmidia_assets() {
    wp_enqueue_style(
        'pratikmidia-fonts',
        'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Newsreader:ital,opsz,wght@1,6..72,400;1,6..72,500&display=swap',
        array(),
        null
    );
    wp_enqueue_style('pratikmidia-style', get_stylesheet_uri(), array('pratikmidia-fonts'), '1.0.0');
}
add_action('wp_enqueue_scripts', 'pratikmidia_assets');

/**
 * GA4 + Meta Pixel injection.
 */
function pratikmidia_tracking_head() {
    $c = pratikmidia_config();
    if (!empty($c['ga4_id'])) : ?>
      <script async src="https://www.googletagmanager.com/gtag/js?id=<?php echo esc_attr($c['ga4_id']); ?>"></script>
      <script>
        window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', '<?php echo esc_js($c['ga4_id']); ?>', { send_page_view: true });
      </script>
    <?php endif;

    if (!empty($c['meta_pixel_id'])) : ?>
      <script>
        !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
        n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
        document,'script','https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', '<?php echo esc_js($c['meta_pixel_id']); ?>');
        fbq('track', 'PageView');
      </script>
    <?php endif;
}
add_action('wp_head', 'pratikmidia_tracking_head', 1);

/**
 * Client-side click tracker used by every WhatsApp CTA.
 */
function pratikmidia_tracking_footer() { ?>
  <script>
    window.pmTrackWhatsApp = function(section, label){
      try {
        if (typeof window.gtag === 'function') {
          window.gtag('event','whatsapp_click',{section:section, cta_label:label||section});
          window.gtag('event','generate_lead',{method:'whatsapp', section:section, cta_label:label||section, value:1, currency:'BRL'});
        }
        if (typeof window.fbq === 'function') {
          window.fbq('track','Lead',{content_name:section, content_category:label||section});
          window.fbq('trackCustom','WhatsAppClick',{section:section, cta_label:label||section});
        }
        console.info('[tracking] whatsapp_click',{section:section,label:label});
      } catch(e){}
    };
  </script>
<?php }
add_action('wp_footer', 'pratikmidia_tracking_footer');

/**
 * Helper: URL for a theme asset.
 */
function pratikmidia_asset($file) {
    return get_stylesheet_directory_uri() . '/assets/' . ltrim($file, '/');
}