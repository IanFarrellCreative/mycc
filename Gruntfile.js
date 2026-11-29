module.exports = function(grunt) {

    grunt.initConfig({
        pkg: grunt.file.readJSON("package.json"),

        /*
         * https://github.com/gruntjs/grunt-contrib-sass
         */
        sass: {
            dist: {
                files: {
                    "css/styles.css": "scss/styles.scss",
                    "css/editor-styles.css": "scss/editor-styles.scss",
                    "css/admin-styles.css": "scss/admin-styles.scss",
                },
            },
        },

        /*
         * https://www.npmjs.com/package/grunt-postcss
         *
         * To compile with autoprefixer -
         * npm install grunt-postcss autoprefixer
         *
         */
        postcss: {
            options: {
                syntax: require('postcss-scss'),
                map: true,
                processors: [
                    require('tailwindcss')(),
                    require('@csstools/postcss-sass')(),
                    require("autoprefixer")()
                ],
            },
            dist: {
                expand: true,
                cwd: 'scss/',
                src: [
                    'styles.scss',
                    'admin-styles.scss',
                    'editor-styles.scss'
                ],
                dest: 'css',
                ext: '.css'
            },
        },

        /*
         * https://purgecss.com/plugins/grunt.html
         */
        // purgecss: {
        //     my_target: {
        //         options: {
        //             whitelist: [...require("purgecss-with-wordpress").whitelist, 'col-sidebar'],
        //             whitelistPatterns: [...require("purgecss-with-wordpress").whitelistPatterns, /mycc-2026-icon-*/],
        //             content: [
        //                 "../ifc-lucario/views/**/*.twig",
        //                 "./views/**/*.twig",
        //                 "./js/dist/*.js",
        //                 "../../plugins/woocommerce/**/*.php",
        //                 "../../plugins/woocommerce/**/*.js",
        //             ],
        //             extractors: [
        //                 {
        //                     extractor: content => content.match(/[\w\-:\.\/\[#%\]\(\)_]+(?<!:)/g) || [],
        //                     extensions: ['twig']
        //                 },
        //             ],
        //         },
        //         files: {
        //             "css/styles.css": ["css/styles.css"],
        //         },
        //     },
        // },

        /*
         * https://github.com/gruntjs/grunt-contrib-cssmin
         */
        cssmin: {
            target: {
                files: [
                    {
                        expand: true,
                        cwd: "css",
                        src: ["*.css"],
                        dest: "css",
                        ext: ".css",
                    },
                ],
            },
        },

        /*
         * https://www.npmjs.com/package/grunt-concat-css
         */
        concat: {
            options: {
                separator: ";",
            },
            dist: {
                src: [
                    "./node_modules/popper.js/dist/umd/popper.js",
                    "./node_modules/lazysizes/lazysizes.min.js",
                    "./node_modules/slick-carousel/slick/slick.min.js",
                    "./node_modules/jquery.marquee/jquery.marquee.min.js",
                    "js/src/**/*.js",
                ],
                dest: "js/dist/mycc-2026.js",
            },
        },

        /*
         * https://github.com/gruntjs/grunt-contrib-uglify
         */
        uglify: {
            options: {
                banner: '/*! mycc-2026 <%= grunt.template.today("dd-mm-yyyy") %> */\n',
            },
            dist: {
                files: {
                    "js/min/mycc-2026.min.js": ["<%= concat.dist.dest %>"],
                },
            },
        },

        /*
         * https://github.com/gruntjs/grunt-contrib-clean
         */
        clean: {
            main: ["release/<%= pkg.version %>"],
        },

        /*
         * https://github.com/gruntjs/grunt-contrib-compress
         */
        compress: {
            main: {
                options: {
                    mode: "zip",
                    archive: "./release/<%= pkg.name %>.<%= pkg.version %>.zip",
                },
                expand: true,
                src: [
                    "**",
                    "!.idea",
                    "!node_modules/**",
                    "!release/**",
                    "!.git/**",
                    "!.sass-cache/**",
                    "!css/src/**",
                    // '!js/src/**',
                    "!img/src/**",
                    "!Gruntfile.js",
                    "!package.json",
                    "!composer.json",
                    "!.gitignore",
                    "!.gitmodules",
                ],
                dest: "<%= pkg.name %>/",
            },
        },

        /*
         * https://github.com/sindresorhus/grunt-svgmin
         */
        svgmin: {
            options: {
                plugins: [{ removeViewBox: false }],
            },
            dist: {
                expand: true,
                cwd: "svg/src",
                src: "*.svg",
                dest: "svg/min",
                ext: ".svg",
                extDot: "first",
            },
        },

        /*
         * https://github.com/sapegin/grunt-webfont
         */
        webfont: {
            icons: {
                src: "svg/src/icons/*.svg",
                dest: "fonts/icons",
                destCss: "scss",
                options: {
                    fontFamilyName: "<%= pkg.name %> Icons",
                    engine: "node",
                    syntax: "bootstrap",
                    fontFilename: "<%= pkg.name %>-icons",
                    stylesheets: ["scss"],
                    htmlDemo: false,
                    optimize: false,
                    normalize: true,
                    ligatures: false,
                    template: "svg/icons-template.css",
                    templateOptions: {
                        baseClass: "<%= pkg.name %>-icon",
                        classPrefix: "<%= pkg.name %>-icon-",
                    },
                },
            },
        },

        /*
         * https://github.com/gruntjs/grunt-contrib-watch
         */
        watch: {
            styles: {
                files: ["tailwind.config.js", "scss/**/*.scss", "../ifc-lucario/scss/**/*.scss", "views/**/*.twig", "../ifc-lucario/views/**/*.twig"],
                tasks: ["postcss", "cssmin"],
                options: {
                    nospawn: true,
                },
            },
            scripts: {
                files: ["Gruntfile.js", "js/src/**/*.js"],
                tasks: ["concat", "uglify"],
                options: {
                    spawn: false,
                },
            },
        },
    });

    grunt.loadNpmTasks('grunt-contrib-sass');
    grunt.loadNpmTasks('@lodder/grunt-postcss');
    grunt.loadNpmTasks('grunt-contrib-cssmin');
    //grunt.loadNpmTasks('grunt-purgecss');

    grunt.loadNpmTasks('grunt-contrib-concat');
    grunt.loadNpmTasks('grunt-contrib-uglify');

    grunt.loadNpmTasks('grunt-contrib-clean');
    grunt.loadNpmTasks('grunt-contrib-compress');
    grunt.loadNpmTasks('grunt-contrib-watch');

    grunt.loadNpmTasks('grunt-svgmin');
    grunt.loadNpmTasks('grunt-webfont');
    // grunt.loadNpmTasks('grunt-svg-sprite');


    grunt.registerTask('default', ['postcss', 'cssmin', 'concat', 'uglify', 'watch']);
    grunt.registerTask('scripts', ['concat', 'uglify']);
    grunt.registerTask('css', ['postcss', 'cssmin']);

    grunt.registerTask('svg', ['svgmin']);
    grunt.registerTask('iconfont', ['webfont']);

    grunt.registerTask('build', ['clean', 'compress']);
};
