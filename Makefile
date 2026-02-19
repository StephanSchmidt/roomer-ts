dev:
	npx tsx watch src/index.ts

build:
	npx tsc

test:
	npx vitest run

lint:
	npx tsc --noEmit

clean:
	rm -f roomer.db
