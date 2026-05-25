const { db } = require('../config/firebase');

exports.saveReservationAnalytics = async (req, res) => {
    const { reservationId, clientName, tableNumber, partySize, productsOrdered, totalAmount } = req.body;

    try {
        const analyticsData = {
            reservationId: reservationId || null,
            clientName: clientName || 'Anonymous',
            timestamp: new Date().toISOString(),
            tableNumber: tableNumber || 0,
            partySize: partySize || 1,
            waitingTimeMinutes: 0,
            productsOrdered: productsOrdered || [],
            totalAmount: totalAmount || 0,
            completedAt: null,
            satisfactionScore: null,
            deviceInfo: {
                browser: req.headers['user-agent'] || 'unknown',
                ip: req.ip || 'unknown'
            }
        };

        const docRef = await db.collection('reservation_analytics').add(analyticsData);
        res.status(201).json({ message: 'Analytics data saved to Firebase', id: docRef.id });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};