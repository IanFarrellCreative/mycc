<?php

define('THEMENAME', 'mycc-2026');

add_action( 'lucario/initialise', function() {
	Lucario::initialise_child('Mycc2026', __DIR__);
} );

function bump_the_block_version( $version, $block ) {
	return 3;
}
add_filter( 'acf/blocks/default_block_version', 'bump_the_block_version', 10, 2 );
