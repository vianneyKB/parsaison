<?php
/**
 * Template Name: Par Saison home
 *
 * Coded homepage (issue #18). Products, categories and vendors come live from
 * WooCommerce and Dokan; copy is plain text here.
 */

get_header();

$ps_shop    = function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'shop' ) : home_url( '/' );
$ps_account = function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'myaccount' ) : wp_login_url();
$ps_service = get_page_by_path( 'shein-shopping-assistance' );
$ps_service = $ps_service ? get_permalink( $ps_service ) : home_url( '/contact/' );

$ps_on_sale = function_exists( 'wc_get_product_ids_on_sale' ) ? wc_get_product_ids_on_sale() : array();
$ps_hero    = $ps_on_sale ? par_saison_products( array( 'include' => $ps_on_sale, 'limit' => 8 ) ) : array();
if ( count( $ps_hero ) < 4 ) {
	$ps_hero = par_saison_products( array( 'limit' => 8 ) );
}
$ps_hero   = array_slice( $ps_hero, 0, 4 );
$ps_new    = array_slice( par_saison_products( array( 'limit' => 12 ) ), 0, 8 );
$ps_cats   = get_terms(
	array(
		'taxonomy'   => 'product_cat',
		'hide_empty' => true,
		'orderby'    => 'count',
		'order'      => 'DESC',
		'number'     => 6,
		'exclude'    => array( (int) get_option( 'default_product_cat' ) ),
	)
);
$ps_vendors = par_saison_vendors( 3 );
$ps_total   = function_exists( 'wp_count_posts' ) ? (int) wp_count_posts( 'product' )->publish : 0;
?>
<main class="ps-home">

	<section class="ps-wrap ps-hero">
		<div class="ps-hero-text">
			<span class="ps-tag"><?php esc_html_e( 'The summer edit', 'bevesi-child' ); ?></span>
			<h1><?php esc_html_e( 'This season\'s finds from independent shops', 'bevesi-child' ); ?></h1>
			<p class="ps-lead"><?php esc_html_e( 'Clothes, jewellery, home goods and appliances from Par Saison vendors, in one checkout. If it isn\'t here, we\'ll buy it for you.', 'bevesi-child' ); ?></p>
			<div class="ps-actions">
				<a class="ps-btn ps-btn-primary" href="<?php echo esc_url( $ps_shop ); ?>"><?php esc_html_e( 'Shop the edit', 'bevesi-child' ); ?></a>
				<a class="ps-btn ps-btn-secondary" href="<?php echo esc_url( $ps_service ); ?>"><?php esc_html_e( 'Order from SHEIN', 'bevesi-child' ); ?></a>
			</div>
		</div>
		<?php if ( $ps_hero ) : ?>
		<div class="ps-hero-grid">
			<?php foreach ( $ps_hero as $p ) : ?>
				<a class="ps-hero-tile" href="<?php echo esc_url( $p->get_permalink() ); ?>">
					<?php echo $p->get_image( 'woocommerce_thumbnail' ); // phpcs:ignore WordPress.Security.EscapeOutput -- core image HTML. ?>
					<span class="ps-tag ps-tag-light"><?php echo esc_html( $p->get_name() ); ?> · <?php echo wp_kses_post( wc_price( $p->get_price() ) ); ?></span>
				</a>
			<?php endforeach; ?>
		</div>
		<?php endif; ?>
	</section>

	<?php if ( $ps_cats && ! is_wp_error( $ps_cats ) ) : ?>
	<section class="ps-wrap ps-cats" aria-label="<?php esc_attr_e( 'Categories', 'bevesi-child' ); ?>">
		<?php foreach ( $ps_cats as $cat ) : ?>
			<a class="ps-cat" href="<?php echo esc_url( get_term_link( $cat ) ); ?>">
				<span class="ps-cat-name"><?php echo esc_html( $cat->name ); ?></span>
				<span class="ps-meta">
					<?php
					/* translators: %d: number of products */
					echo esc_html( sprintf( _n( '%d item', '%d items', $cat->count, 'bevesi-child' ), $cat->count ) );
					?>
				</span>
			</a>
		<?php endforeach; ?>
	</section>
	<?php endif; ?>

	<?php if ( $ps_new ) : ?>
	<section class="ps-wrap ps-section">
		<div class="ps-section-head">
			<h2><?php esc_html_e( 'New in', 'bevesi-child' ); ?></h2>
			<a class="ps-link" href="<?php echo esc_url( $ps_shop ); ?>">
				<?php
				/* translators: %d: number of products */
				echo esc_html( $ps_total ? sprintf( __( 'See all %d products', 'bevesi-child' ), $ps_total ) : __( 'See all products', 'bevesi-child' ) );
				?>
			</a>
		</div>
		<div class="ps-grid">
			<?php foreach ( $ps_new as $p ) : ?>
				<a class="ps-card" href="<?php echo esc_url( $p->get_permalink() ); ?>">
					<span class="ps-card-img">
						<?php echo $p->get_image( 'woocommerce_thumbnail' ); // phpcs:ignore WordPress.Security.EscapeOutput -- core image HTML. ?>
						<?php if ( $p->is_on_sale() ) : ?><span class="ps-sale"><?php esc_html_e( 'Sale', 'bevesi-child' ); ?></span><?php endif; ?>
					</span>
					<span class="ps-card-body">
						<span>
							<span class="ps-card-name"><?php echo esc_html( $p->get_name() ); ?></span>
							<span class="ps-meta"><?php echo esc_html( par_saison_product_category( $p ) ); ?></span>
						</span>
						<span class="ps-price"><?php echo wp_kses_post( $p->get_price_html() ); ?></span>
					</span>
				</a>
			<?php endforeach; ?>
		</div>
	</section>
	<?php endif; ?>

	<section class="ps-band">
		<div class="ps-wrap ps-shops">
			<div class="ps-shops-text">
				<h2><?php esc_html_e( 'Shops on Par Saison', 'bevesi-child' ); ?></h2>
				<p><?php esc_html_e( 'Each vendor runs their own store, sets their own prices and ships their own orders. You pay once at checkout.', 'bevesi-child' ); ?></p>
				<a class="ps-btn ps-btn-dark" href="<?php echo esc_url( $ps_account ); ?>"><?php esc_html_e( 'Open a shop on Par Saison', 'bevesi-child' ); ?></a>
			</div>
			<?php if ( $ps_vendors ) : ?>
			<div class="ps-shop-list">
				<?php foreach ( $ps_vendors as $v ) : ?>
					<a class="ps-shop" href="<?php echo esc_url( $v['url'] ); ?>">
						<img src="<?php echo esc_url( $v['avatar'] ); ?>" alt="" width="48" height="48" loading="lazy">
						<span class="ps-card-name"><?php echo esc_html( $v['name'] ); ?></span>
						<span class="ps-link"><?php esc_html_e( 'Visit the shop', 'bevesi-child' ); ?></span>
					</a>
				<?php endforeach; ?>
			</div>
			<?php endif; ?>
		</div>
	</section>

	<section class="ps-wrap ps-service" id="service">
		<div class="ps-service-text">
			<span class="ps-tag"><?php esc_html_e( 'We buy it for you', 'bevesi-child' ); ?></span>
			<h2><?php esc_html_e( 'Order from SHEIN, Takealot or Woolworths through us', 'bevesi-child' ); ?></h2>
			<p class="ps-lead"><?php esc_html_e( 'Send the product links. We send a quote with the item price, our fee, shipping and customs, so you know the total before you pay.', 'bevesi-child' ); ?></p>
			<ol class="ps-steps">
				<li><b><?php esc_html_e( 'Send the links', 'bevesi-child' ); ?></b><span><?php esc_html_e( 'Paste product links or upload a cart screenshot', 'bevesi-child' ); ?></span></li>
				<li><b><?php esc_html_e( 'Get your quote', 'bevesi-child' ); ?></b><span><?php esc_html_e( 'By WhatsApp or email, with every cost listed', 'bevesi-child' ); ?></span></li>
				<li><b><?php esc_html_e( 'Pay, and we place the order', 'bevesi-child' ); ?></b><span><?php esc_html_e( 'Card, bank transfer or cash on delivery', 'bevesi-child' ); ?></span></li>
				<li><b><?php esc_html_e( 'Delivery or pickup', 'bevesi-child' ); ?></b><span><?php esc_html_e( 'We track it through customs and let you know', 'bevesi-child' ); ?></span></li>
			</ol>
			<a class="ps-btn ps-btn-primary" href="<?php echo esc_url( $ps_service ); ?>"><?php esc_html_e( 'Request a quote', 'bevesi-child' ); ?></a>
			<p class="ps-meta ps-note"><?php esc_html_e( 'We never ask for your SHEIN password', 'bevesi-child' ); ?></p>
		</div>
		<div class="ps-quote" aria-label="<?php esc_attr_e( 'What a quote shows', 'bevesi-child' ); ?>">
			<div class="ps-quote-head"><b><?php esc_html_e( 'Your quote', 'bevesi-child' ); ?></b><span class="ps-meta"><?php esc_html_e( 'Example', 'bevesi-child' ); ?></span></div>
			<div class="ps-row"><span><?php esc_html_e( 'Items from the store', 'bevesi-child' ); ?></span><span><?php esc_html_e( 'store price', 'bevesi-child' ); ?></span></div>
			<div class="ps-row"><span><?php esc_html_e( 'Par Saison fee', 'bevesi-child' ); ?></span><span><?php esc_html_e( 'fixed, shown upfront', 'bevesi-child' ); ?></span></div>
			<div class="ps-row"><span><?php esc_html_e( 'Shipping', 'bevesi-child' ); ?></span><span><?php esc_html_e( 'by weight', 'bevesi-child' ); ?></span></div>
			<div class="ps-row"><span><?php esc_html_e( 'Customs and import VAT', 'bevesi-child' ); ?></span><span><?php esc_html_e( 'estimated', 'bevesi-child' ); ?></span></div>
			<div class="ps-row ps-total"><span><?php esc_html_e( 'Total to pay', 'bevesi-child' ); ?></span><span><?php esc_html_e( 'before we order', 'bevesi-child' ); ?></span></div>
		</div>
	</section>

</main>
<?php
get_footer();
