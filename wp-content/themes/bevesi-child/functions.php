<?php
/**
 * Bevesi Child functions.
 *
 * Loads the parent styles, the Par Saison design layer (style.css) and its fonts,
 * and the helpers used by page-templates/home-saison.php.
 */

function bevesi_child_enqueue_styles() {
	wp_enqueue_style( 'parent-style', get_template_directory_uri() . '/style.css' );
	wp_enqueue_style(
		'par-saison-fonts',
		'https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&family=Newsreader:opsz,wght@6..72,400;6..72,500&display=swap',
		array(),
		null
	);
	wp_enqueue_style(
		'bevesi-child-style',
		get_stylesheet_directory_uri() . '/style.css',
		array( 'bevesi-style', 'par-saison-fonts' ),
		wp_get_theme()->get( 'Version' )
	);
}
add_action( 'wp_enqueue_scripts', 'bevesi_child_enqueue_styles', 99 );

/**
 * Products for a homepage row: published, visible in the catalogue, with a photo.
 *
 * @param array $args Extra wc_get_products() args.
 * @return WC_Product[]
 */
function par_saison_products( $args = array() ) {
	if ( ! function_exists( 'wc_get_products' ) ) {
		return array();
	}
	$products = wc_get_products(
		array_merge(
			array(
				'status'     => 'publish',
				'visibility' => 'catalog',
				'orderby'    => 'date',
				'order'      => 'DESC',
				'limit'      => 8,
			),
			$args
		)
	);
	// shortcut: products without a photo are skipped (this also hides Dokan's system products); fine until real products ship without images.
	return array_values(
		array_filter(
			$products,
			function ( $p ) {
				return $p->get_image_id() && '' !== $p->get_price();
			}
		)
	);
}

/**
 * First category name of a product, for the card's meta line.
 */
function par_saison_product_category( $product ) {
	$terms = get_the_terms( $product->get_id(), 'product_cat' );
	return ( $terms && ! is_wp_error( $terms ) ) ? $terms[0]->name : '';
}

/**
 * Approved Dokan vendors, or an empty array without Dokan.
 *
 * @return array[] Each: name, url, avatar.
 */
function par_saison_vendors( $limit = 3 ) {
	if ( ! function_exists( 'dokan_get_sellers' ) || ! function_exists( 'dokan' ) ) {
		return array();
	}
	$sellers = dokan_get_sellers( array( 'number' => $limit, 'status' => 'approved' ) );
	$out     = array();
	foreach ( (array) ( $sellers['users'] ?? array() ) as $user ) {
		$vendor = dokan()->vendor->get( $user->ID );
		if ( ! $vendor || ! $vendor->get_shop_name() ) {
			continue;
		}
		$out[] = array(
			'name'   => $vendor->get_shop_name(),
			'url'    => $vendor->get_shop_url(),
			'avatar' => $vendor->get_avatar(),
		);
	}
	return $out;
}
