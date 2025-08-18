import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TextInput, Button, Card, Group, Title, Container, Alert, Loader, Stack, Text } from '@mantine/core';
import { IconMail, IconCheck, IconAlertCircle } from '@tabler/icons-react';
import { useForm } from '@mantine/form';
import api from '../api/client';

export default function Inviteform() {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const form = useForm({
        initialValues: {
            email: '',
            name: '',
            role: 'agent',
        },
        validate: {
            email: (value) => (/^\S+@\S+$/.test(value) ? null : 'Invalid email'),
            name: (value) => (value.trim().length >= 2 ? null : 'Name must be at least 2 characters'),
        },
    });

    const handleSubmit = async (values) => {
        setLoading(true);
        setError('');
        setSuccess(false);

        try {
            const response = await api.post('/api/invitations/send', {
                email: values.email,
                name: values.name,
                role: values.role,
            });

            if (response.data.success) {
                setSuccess(true);
                form.reset();
                setTimeout(() => {
                    navigate('/login');
                }, 3000);
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to send invitation');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container size={420} my={40}>
            <Card withBorder shadow="md" p={30} radius="md">
                <Title order={2} ta="center" mb={20}>
                    Invite Team Member
                </Title>

                <Text c="dimmed" size="sm" ta="center" mb={30}>
                    Send an invitation to join your travel CRM
                </Text>

                {error && (
                    <Alert icon={<IconAlertCircle size={16} />} color="red" mb="md">
                        {error}
                    </Alert>
                )}

                {success && (
                    <Alert icon={<IconCheck size={16} />} color="green" mb="md">
                        Invitation sent successfully! Redirecting to login...
                    </Alert>
                )}

                <form onSubmit={form.onSubmit(handleSubmit)}>
                    <Stack>
                        <TextInput
                            label="Full Name"
                            placeholder="John Doe"
                            {...form.getInputProps('name')}
                            required
                        />

                        <TextInput
                            label="Email Address"
                            placeholder="john@example.com"
                            {...form.getInputProps('email')}
                            required
                        />

                        <TextInput
                            label="Role"
                            placeholder="agent"
                            {...form.getInputProps('role')}
                            disabled
                            description="Default role for new team members"
                        />

                        <Button type="submit" loading={loading} fullWidth>
                            Send Invitation
                        </Button>
                    </Stack>
                </form>

                <Text size="sm" c="dimmed" ta="center" mt="md">
                    Already have an account?{' '}
                    <Text
                        component="a"
                        href="/login"
                        c="blue"
                        style={{ cursor: 'pointer' }}
                    >
                        Login here
                    </Text>
                </Text>
            </Card>
        </Container>
    );
}
