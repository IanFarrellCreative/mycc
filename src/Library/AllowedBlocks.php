<?php

namespace Mycc2026\Library;

class AllowedBlocks {

    public function __construct() {
        add_filter( 'allowed_block_types_all', array($this, 'apply_allowlist'), 10, 2 );
    }

    public function apply_allowlist ( $allowed_blocks, $block_editor_context ) {
        
        // Get all of the Custom ACF block names.
        $acf_blocks = [];
        // foreach (acf_get_block_types() as $block) {
        //     $acf_blocks[] = $block['name'];
        // }
        foreach (acf_get_block_types() as $block) {
			if($block['name'] != "acf/backgrounds" && $block['name'] != "acf/basic-content" && $block['name'] != "acf/basic-buttons" && $block['name'] != "acf/article-content"){
				$acf_blocks[] = $block['name'];
			}
        }

        // Blocks for single posts
        $post_blocks = [
            'core/block', // Allows reusable blocks
            'core/image',
            'core/paragraph',
            'core/heading',
            'core/list',
            'core/embed',
            'core/video',
            'core/quote',
            'core/table',
            'core/freeform',
            'core/html',
            'core/separator',
            'core/spacer',
            'core/shortcode',
            'acf/basic-hero',
            'acf/article-content',
            'acf/pullout',
        ];

        // Custom ACF blocks exceptions for posts.
        $post_custom_blocks = [
            'acf/accordion',
            'acf/button',
            'acf/button-group',
            'acf/statistic',
            'acf/downloads',
            'acf/numbered-list',
            'acf/features',
        ];

        // Layout blocks.
        $layout_blocks = [
            'core/text-columns',
            'core/group',
            'core/columns',
            'core/column',
        ];

        $all_blocks = array_merge( $acf_blocks, $post_blocks, $layout_blocks );
        $posts_only_blocks = array_merge( $post_blocks, $post_custom_blocks );

        // Specify which post type(s) are allowed to use all blocks.
        // This way you can mix it up with the above if necessary for different post types.
        switch ($block_editor_context->post->post_type ?? 'post') {
            case 'page':
                return $all_blocks;

            case 'post':
            default:
                return $posts_only_blocks;
        }
    }
}
