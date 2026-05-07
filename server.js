#!/usr/bin/env node
var prerender = require('./lib');

var extraChromeFlags = process.env.EXTRA_CHROME_FLAGS
	? process.env.EXTRA_CHROME_FLAGS.split(',')
			.map((flag) => flag.trim())
			.filter(Boolean)
	: undefined;

var server = prerender({ extraChromeFlags: extraChromeFlags });

server.use(prerender.sendPrerenderHeader());
server.use(prerender.browserForceRestart());
// server.use(prerender.blockResources());
server.use(prerender.addMetaTags());
server.use(prerender.removeScriptTags());
server.use(prerender.httpHeaders());

server.start();
