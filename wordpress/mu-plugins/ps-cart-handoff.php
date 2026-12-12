<?php
/**
 * Plugin Name: Par Saison cart handoff
 * Description: Lets the headless storefront (storefront/ in the repo) send a whole cart to WooCommerce checkout:
 *              /?ps_cart=ID:QTY,ID:QTY  (ID may be a product or a variation). Replaces the WooCommerce cart
 *              with those lines and redirects to /checkout/. Not installed on live until kb approves.
 * Version:     1.0.0
 */

defined( 'ABSPATH' ) || exit;

add_action(
	'wp_loaded',
	function () {
		if ( empty( $_GET['ps_cart'] ) || ! function_exists( 'WC' ) || is_admin() || wp_doing_ajax() ) {
			return;
		}
		if ( null === WC()->cart ) {
			return;
		}

		$raw   = sanitize_text_field( wp_unslash( $_GET['ps_cart'] ) );
		$pairs = array_slice( array_filter( explode( ',', $raw ) ), 0, 50 );
		$lines = array();

		foreach ( $pairs as $pair ) {
			$bits = explode( ':', $pair );
			$id   = absint( $bits[0] ?? 0 );
			$qty  = min( 99, max( 1, absint( $bits[1] ?? 1 ) ) );
			if ( $id > 0 ) {
				$lines[] = array( $id, $qty );
			}
		}

		if ( empty( $lines ) ) {
			return;
		}

		WC()->cart->empty_cart();

		foreach ( $lines as $line ) {
			$product = wc_get_product( $line[0] );
			if ( ! $product || 'publish' !== get_post_status( $product->get_parent_id() ? $product->get_parent_id() : $product->get_id() ) || ! $product->is_purchasable() ) {
				continue;
			}
			if ( $product->is_type( 'variation' ) ) {
				WC()->cart->add_to_cart( $product->get_parent_id(), $line[1], $product->get_id(), $product->get_variation_attributes() );
			} else {
				WC()->cart->add_to_cart( $product->get_id(), $line[1] );
			}
		}

		// Runs before WooCommerce's own add-to-cart handler (priority 20), so the fallback
		// add-to-cart parameter the storefront also sends is never processed twice.
		wp_safe_redirect( wc_get_checkout_url() );
		exit;
	},
	5
);
