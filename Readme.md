Copy-Item .env.example .env
npx prisma migrate dev
npm run prisma:seed
npx prisma generate
npm run dev