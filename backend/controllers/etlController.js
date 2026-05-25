const { db } = require('../config/firebase');
const mysql = require('../config/db');

exports.runETL = async (req, res) => {
    try {
        const snapshot = await db.collection('reservation_analytics').get();
        const firebaseData = [];
        
        snapshot.forEach(doc => {
            firebaseData.push({ id: doc.id, ...doc.data() });
        });

        const createTableQuery = `
            CREATE TABLE IF NOT EXISTS etl_reservations_analytics (
                id INT AUTO_INCREMENT PRIMARY KEY,
                client_name VARCHAR(100),
                reservation_date DATE,
                reservation_time TIME,
                party_size INT,
                total_amount DECIMAL(10,2),
                firebase_doc_id VARCHAR(100),
                imported_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `;
        
        await mysql.execute(createTableQuery);

        let insertedCount = 0;
        
        for (const item of firebaseData) {
            const transformedData = {
                client_name: item.clientName || 'Unknown',
                reservation_date: item.timestamp ? item.timestamp.split('T')[0] : new Date().toISOString().split('T')[0],
                reservation_time: item.timestamp ? item.timestamp.split('T')[1].split('.')[0] : '00:00:00',
                party_size: item.partySize || 1,
                total_amount: item.totalAmount || 0,
                firebase_doc_id: item.id
            };

            const insertQuery = `
                INSERT INTO etl_reservations_analytics 
                (client_name, reservation_date, reservation_time, party_size, total_amount, firebase_doc_id)
                VALUES (?, ?, ?, ?, ?, ?)
            `;

            await mysql.execute(insertQuery, [
                transformedData.client_name,
                transformedData.reservation_date,
                transformedData.reservation_time,
                transformedData.party_size,
                transformedData.total_amount,
                transformedData.firebase_doc_id
            ]);
            
            insertedCount++;
        }

        res.json({
            message: 'ETL process completed successfully',
            extracted: firebaseData.length,
            loaded: insertedCount
        });

    } catch (error) {
        console.error('ETL Error:', error);
        res.status(500).json({ error: error.message });
    }
};