import { execSync } from 'child_process';
import pkg from 'colors';
import pkg1 from 'fast-glob';
import { readFileSync, writeFileSync } from 'fs';
import { minify } from 'uglify-js';
import { createWriteStream } from 'fs';

import archiver from 'archiver';

const { grey, green } = pkg;
const { sync } = pkg1;


async function minifyjs(input, output, sourceMap = false) {
	const inputParam = {
		input: readFileSync(input).toString()
	};
	let ret = await minify(inputParam, { sourceMap });
	if (ret.error) {
		throw ret.error;
	}
	writeFileSync(output, ret.code);
	if (ret.map) {
		writeFileSync(output + '.map', ret.map);
	}
}

async function compressDirectory(directoryPath, zipFilePath) {
	const output = createWriteStream(zipFilePath);
	const archive = archiver('zip', { zlib: { level: 9 } });

	output.on('close', function () {
		console.log('Compression completed successfully');
	});

	archive.on('warning', function (error) {
		if (error.code === 'ENOENT') {
			console.warn(error);
		} else {
			throw error;
		}
	});

	archive.on('error', function (error) {
		throw error;
	});

	archive.pipe(output);
	archive.directory(directoryPath, false);
	await archive.finalize();
}


async function publish(dist, mode = 'production') {
	console.log('开始构建项目', mode);
	// 构建项目(请注意，使用 Vite 进行打包时，不再需要手动执行其他的构建任务（如压缩脚本、处理样式等）。Vite 会自动处理这些任务，并提供了一些配置选项来自定义构建行为。)
	execSync(`vite build`, {
		stdio: 'inherit'
	});

	console.log('开始压缩本地库JS文件');
	for (const js of sync(`${dist}/**/*.js`)) {
		if (js.match(`${dist}/assets/`)) continue;
		console.log(grey('压缩脚本'), grey(js));
		await minifyjs(js, js);
	}

	console.log('开始压缩dist目录为zip文件');
	const zipFilePath = `HetaitangWeb.zip`; // Set the desired path for the resulting zip file
	await compressDirectory(`${dist}`, zipFilePath);

	console.log(green('项目构建完成'));
}


const mode = process.argv.indexOf('--test') != -1 ? 'test' : 'production';
publish('dist', mode);
