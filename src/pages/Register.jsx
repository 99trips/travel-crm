import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { TextInput, PasswordInput, Button, Card, Group, Title, Container, Alert, Loader, Stack, Text, Checkbox } from '@mantine/core';
import { IconCheck, IconAlertCircle, IconLock, IconMail, IconUser } from '@tabler/icons-react';
import { useForm } from '@mantine/form';
import api from '../api/client';

export default function Register() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [invitationData, setInvitationData] = useState(null);
    const [verifying, setVerifying] = useState(true);

    const token = searchParams.get('token');

    const form = useForm({
        initialValues: {
            name: '',
            email: '',
            password: '',
            confirmPassword: '',
            phone: '',
            agreeTerms: false,
        },
        validate: {
            name: (value) => (value.trim().length >= 2 ? null : 'Name must be at least 2 characters'),
            password: (value) => (value.length >= 6 ? null : 'Password must be at least 6 characters'),
            confirmPassword: (value, values) => (value === values.password ? null : 'Passwords do not match'),
            agreeTerms: (value) => (value ? null : 'You must agree to the terms'),
        },
    });

    useEffect(() => {
        verifyInvitation();
    }, [token]);

    const verifyInvitation = async () => {
        if (!token) {
            setError('Invalid invitation link');
            setVerifying(false);
            return;
        }

        try {
            const response = await api.get(`/api/invitations/verify/${token}`);
            if (response.data.valid) {
                setInvitationData(response.data.invitation);
                form.setFieldValue('email', response.data.invitation.email);
                form.setFieldValue('name', response.data.invitation.name);
            } else {
                setError('Invalid or expired invitation link');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to verify invitation');
        } finally {
            setVerifying(false);
        }
    };

    const handleSubmit = async (values) => {
        if (!invitationData) {
            setError('Invalid invitation');
            return;
        }

        setLoading(true);
        setError('');

        try {
            const response = await api.post('/api/auth/register', {
                name: values.name,
                email: values.email,
                password: values.password,
                phone: values.phone,
                invitationToken: token,
                role: invitationData.role || 'agent',
            });

            if (response.data.success) {
                setSuccess(true);
                localStorage.setItem('token', response.data.token);
                localStorage.setItem('user', JSON.stringify(response.data.user));

                setTimeout(() => {
                    navigate('/dashboard');
                }, 2000);
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    if (verifying) {
        return (
            <Container size={420} my={40}>
                <Card withBorder shadow="md" p={30} radius="md">
                    <Group position="center">
                        <Loader size="md" />
                        <Text>Verifying invitation...</Text>
                    </Group>
                </Card>
            </Container>
        );
    }

    return (
        <Container size={420} my={40}>
            <Card withBorder shadow="md" p={30} radius="md">
                <Title order={2} ta="center" mb={20}>
                    Complete Registration
                </Title>

                {invitationData && (
                    <Alert color="blue" mb="md">
                        You've been invited by {invitationData.invitedBy?.name || 'your organization'}
                        to join as {invitationData.role || 'a team member'}
                    </Alert>
                )}

                {error && (
                    <Alert icon={<IconAlertCircle size={16} />} color="red" mb="md">
                        {error}
                    </Alert>
                )}

                {success && (
                    <Alert icon={<IconCheck size={16} />} color="green" mb="md">
                        Registration successful! Redirecting to dashboard...
                    </Alert>
                )}

                <form onSubmit={form.onSubmit(handleSubmit)}>
                    <Stack>
                        <TextInput
                            label="Full Name"
                            placeholder="John Doe"
                            {...form.getInputProps('name')}
                            required
                            icon={<IconUser size={16} />}
                        />

                        <TextInput
                            label="Email Address"
                            placeholder="john@example.com"
                            {...form.getInputProps('email')}
                            required
                            disabled
                            icon={<IconMail size={16} />}
                        />

                        <TextInput
                            label="Phone Number"
                            placeholder="+1234567890"
                            {...form.getInputProps('phone')}
                            required
                        />

                        <PasswordInput
                            label="Password"
                            placeholder="••••••••"
                            {...form.getInputProps('password')}
                            required
                            icon={<IconLock size={16} />}
                        />

                        <PasswordInput
                            label="Confirm Password"
                            placeholder="••••••••"
                            {...form.getInputProps('confirmPassword')}
                            required
                            icon={<IconLock size={16} />}
                        />

                        <Checkbox
                            label="I agree to the terms and conditions"
                            {...form.getInputProps('agreeTerms', { type: 'checkbox' })}
                        />

                        <Button type="submit" loading={loading} fullWidth>
                            Complete Registration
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
