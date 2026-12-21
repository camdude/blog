// pages/api/mailchimp-webhook.js
import mailchimp from '@mailchimp/mailchimp_marketing'
import { randomUUID } from 'crypto'
import { getOrCreateSubscriber } from '../../lib/api'

mailchimp.setConfig({
    apiKey: process.env.MAILCHIMP_API_KEY,
    server: process.env.MAILCHIMP_SERVER_PREFIX,
})

export const config = {
    api: {
        bodyParser: {
            type: 'application/x-www-form-urlencoded',
        },
    },
}

export default async function handler(req, res) {
    if (req.method === 'GET') {
        return res.status(200).send('OK')
    }

    if (req.method !== 'POST') {
        return res.status(405).send('Method not allowed')
    }

    // console.log('Webhook body:', JSON.stringify(req.body))

    const type = req.body['type']
    const email = req.body['data[email]']
    const fname = req.body['data[merges][FNAME]'] || ''
    const lname = req.body['data[merges][LNAME]'] || ''
    const id = req.body['data[id]']
    const name = `${fname} ${lname}`.trim()

    if (type !== 'subscribe') {
        return res.status(200).send('Ignored')
    }

    if (!email || !id) {
        return res.status(400).send('Missing email or id')
    }

    try {
        // Only used if this is the first call for this subscriber
        const { token } = await getOrCreateSubscriber({
            name,
            email,
            mailchimpId: id,
            token: randomUUID(),
        })

        // Safe to repeat: every call writes the same token back
        await mailchimp.lists.updateListMember(
            process.env.MAILCHIMP_AUDIENCE_ID,
            email,
            {
                merge_fields: {
                    TOKEN: token,
                },
            }
        )

        return res.status(200).send('OK')
    } catch (err) {
        console.error(err)
        return res.status(500).send('Error')
    }
}