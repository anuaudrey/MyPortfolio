/*
 * Author: Audrey Anulegeh
 * lastly modified: November 28 2026
 *
 * Description:
 *This file contains the controller functions for handling analytics-related operations in the application. It provides functionality to track public page visits and retrieve analytics data for the portfolio.
 * The trackVisit function records a public page view by validating the submitted information and storing it in the database. It ensures that the visitorId, sessionId, eventId, and page are valid before saving the data.
 * The getAnalytics function retrieves portfolio analytics for a specified period (7 or 30 days). It calculates total visits, total views, unique visitors, daily averages, and popular pages based on the recorded analytics data. The function also includes days with no visitors in the daily statistics.
 * The controller uses the Analytics model to interact with the database and perform the necessary operations. It handles errors appropriately and returns JSON responses indicating the success or failure of the operations.
 *
*/

const Analytics = require('../models/analytics');

const publicPages = [
    "/",
    "/about",
    "/projects",
    "/services",
    "/references",
    "/contact"
];

// Record a public page view
exports.trackVisit = async function (req, res, next) {

    try {

        const {
            visitorId,
            sessionId,
            eventId,
            page
        } = req.body;

        // Validate the submitted information
        const identifiers = [
            visitorId,
            sessionId,
            eventId
        ];

        const validIdentifiers = identifiers.every(
            value =>
                typeof value === "string" &&
                value.length > 0 &&
                value.length <= 100
        );

        if (
            !validIdentifiers ||
            !publicPages.includes(page)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid analytics data."
            });
        }

        await Analytics.updateOne(
            { eventId: eventId },
            {
                $setOnInsert: {
                    visitorId: visitorId,
                    sessionId: sessionId,
                    eventId: eventId,
                    page: page,
                    visitedAt: new Date()
                }
            },
            { upsert: true }
        );

        return res.status(200).json({
            success: true,
            message: "Page view recorded successfully."
        });

    } catch (error) {

        // Ignore a duplicate tracking event
        if (error.code === 11000) {
            return res.status(200).json({
                success: true,
                message: "Page view already recorded."
            });
        }

        next(error);
    }
};


// Retrieve portfolio analytics
exports.getAnalytics = async function (req, res, next) {

    try {

        const days = Number(req.query.days || 7);

        if (![7, 30].includes(days)) {
            return res.status(400).json({
                success: false,
                message: "Period must be 7 or 30 days."
            });
        }

        // Start of today's date in UTC
        const today = new Date();

        today.setUTCHours(0, 0, 0, 0);

        // Beginning of the requested period
        const startDate = new Date(today);

        startDate.setUTCDate(
            startDate.getUTCDate() - (days - 1)
        );

        // End of the requested period
        const endDate = new Date(today);

        endDate.setUTCDate(
            endDate.getUTCDate() + 1
        );

        const [result] = await Analytics.aggregate([

            {
                $match: {
                    visitedAt: {
                        $gte: startDate,
                        $lt: endDate
                    }
                }
            },

            {
                $facet: {

                    // Total statistics
                    totals: [
                        {
                            $group: {
                                _id: null,
                                views: { $sum: 1 },
                                sessions: {
                                    $addToSet: "$sessionId"
                                },
                                visitors: {
                                    $addToSet: "$visitorId"
                                }
                            }
                        },
                        {
                            $project: {
                                _id: 0,
                                views: 1,
                                visits: {
                                    $size: "$sessions"
                                },
                                uniqueVisitors: {
                                    $size: "$visitors"
                                }
                            }
                        }
                    ],

                    // Statistics for each day
                    daily: [
                        {
                            $group: {
                                _id: {
                                    $dateToString: {
                                        format: "%Y-%m-%d",
                                        date: "$visitedAt",
                                        timezone: "UTC"
                                    }
                                },
                                views: { $sum: 1 },
                                sessions: {
                                    $addToSet: "$sessionId"
                                }
                            }
                        },
                        {
                            $project: {
                                _id: 0,
                                date: "$_id",
                                views: 1,
                                visits: {
                                    $size: "$sessions"
                                }
                            }
                        },
                        {
                            $sort: { date: 1 }
                        }
                    ],

                    // Most visited public pages
                    popularPages: [
                        {
                            $group: {
                                _id: "$page",
                                views: { $sum: 1 }
                            }
                        },
                        {
                            $sort: { views: -1 }
                        },
                        {
                            $project: {
                                _id: 0,
                                page: "$_id",
                                views: 1
                            }
                        }
                    ]
                }
            }
        ]);

        const totals = result.totals[0] || {
            views: 0,
            visits: 0,
            uniqueVisitors: 0
        };

        const daily = [];

        // Include days that received no visitors
        for (let i = 0; i < days; i++) {

            const date = new Date(startDate);

            date.setUTCDate(
                startDate.getUTCDate() + i
            );

            const dateKey = date
                .toISOString()
                .split("T")[0];

            const existingDay = result.daily.find(
                item => item.date === dateKey
            );

            daily.push({
                date: dateKey,

                day: date.toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    timeZone: "UTC"
                }),

                visits: existingDay?.visits || 0,

                views: existingDay?.views || 0
            });
        }

        const dailyAverage = Number(
            (
                daily.reduce(
                    (total, item) => total + item.visits,
                    0
                ) / days
            ).toFixed(1)
        );

        return res.status(200).json({
            success: true,
            message: "Analytics retrieved successfully.",

            data: {
                period: days,
                totalVisits: totals.visits,
                totalViews: totals.views,
                uniqueVisitors: totals.uniqueVisitors,
                dailyAverage: dailyAverage,
                daily: daily,
                popularPages: result.popularPages
            }
        });

    } catch (error) {
        next(error);
    }
};