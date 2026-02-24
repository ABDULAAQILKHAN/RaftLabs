import { PrismaClient, OrderStatus } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Seeding database...\n');

    // ── Clean existing data (in correct order to respect FK constraints) ──
    await prisma.orderItem.deleteMany();
    await prisma.order.deleteMany();
    await prisma.menuItem.deleteMany();

    // ── Menu Items ──────────────────────────────────────────────
    const margherita = await prisma.menuItem.create({
        data: {
            name: 'Margherita Pizza',
            description:
                'Classic pizza with fresh mozzarella, San Marzano tomato sauce, and basil on a thin crust.',
            price: 12.99,
            imageUrl:
                'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600',
        },
    });

    const burger = await prisma.menuItem.create({
        data: {
            name: 'BBQ Chicken Burger',
            description:
                'Juicy grilled chicken breast with smoky BBQ sauce, cheddar cheese, crispy onion rings, and pickles.',
            price: 10.49,
            imageUrl:
                'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600',
        },
    });

    const salad = await prisma.menuItem.create({
        data: {
            name: 'Caesar Salad',
            description:
                'Crisp romaine lettuce, parmesan shavings, croutons, and house-made Caesar dressing.',
            price: 8.99,
            imageUrl:
                'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=600',
        },
    });

    const ramen = await prisma.menuItem.create({
        data: {
            name: 'Spicy Ramen',
            description:
                'Rich pork-bone broth with wavy noodles, chashu pork, soft-boiled egg, nori, and chili oil.',
            price: 14.99,
            imageUrl:
                'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600',
        },
    });

    const fishChips = await prisma.menuItem.create({
        data: {
            name: 'Fish & Chips',
            description:
                'Beer-battered Atlantic cod fillets with golden fries, mushy peas, and tartar sauce.',
            price: 13.49,
            imageUrl:
                'https://images.unsplash.com/photo-1579208030886-b1715a638709?w=600',
        },
    });

    const lavaCake = await prisma.menuItem.create({
        data: {
            name: 'Chocolate Lava Cake',
            description:
                'Warm dark-chocolate cake with a molten center, served with vanilla ice cream.',
            price: 7.99,
            imageUrl:
                'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=600',
        },
    });

    console.log('✅ Seeded 6 menu items');

    // ── Sample Order ────────────────────────────────────────────
    const order = await prisma.order.create({
        data: {
            customerName: 'Jane Smith',
            customerAddress: '42 Elm Street, Apt 7, Brooklyn, NY 11201',
            customerPhone: '+1-555-987-6543',
            status: OrderStatus.PREPARING,
            orderItems: {
                create: [
                    {
                        menuItemId: margherita.id,
                        quantity: 2,
                        price: margherita.price * 2,
                    },
                    {
                        menuItemId: ramen.id,
                        quantity: 1,
                        price: ramen.price,
                    },
                    {
                        menuItemId: lavaCake.id,
                        quantity: 1,
                        price: lavaCake.price,
                    },
                ],
            },
        },
        include: { orderItems: true },
    });

    console.log(
        `✅ Seeded sample order #${order.id} with ${order.orderItems.length} items\n`,
    );
    console.log('🎉 Seeding complete!');
}

main()
    .catch((e) => {
        console.error('❌ Seed failed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
