import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

const CONFIG_NAME = 'unstable_dynamicStaleTime';
const require = createRequire(import.meta.url);
const nextPackagePath = require.resolve('next/package.json');
const nextDir = path.dirname(nextPackagePath);
const { version } = JSON.parse(readFileSync(nextPackagePath, 'utf8'));

const checks = [
  { file: 'dist/build/segment-config/app/app-segment-config.js', role: '페이지 설정 항목 등록' },
  { file: 'dist/server/app-render/create-component-tree.js', role: '서버에서 페이지 값 읽기' },
];

const readOrEmpty = (file) => {
  try {
    return readFileSync(path.join(nextDir, file), 'utf8');
  } catch {
    return '';
  }
};

const missing = checks.filter(({ file }) => !readOrEmpty(file).includes(CONFIG_NAME));

if (missing.length > 0) {
  console.error(`next ${version}에서 ${CONFIG_NAME} 지원을 찾지 못했습니다.`);
  for (const { file, role } of missing) console.error(`- ${role}: ${file}`);
  console.error(
    'Next 릴리스 노트에서 이름 변경·삭제 여부를 확인하고 페이지 설정을 함께 고쳐 주세요.',
  );
  process.exit(1);
}

console.log(`next ${version}: ${CONFIG_NAME} 지원 확인`);
