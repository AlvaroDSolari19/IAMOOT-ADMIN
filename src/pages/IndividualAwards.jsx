import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Card, Form, Table } from 'react-bootstrap';

import api from '../services/api';

function IndividualAwards() {

    const navigate = useNavigate();

    const [selectedLanguage, setSelectedLanguage] = useState('ALL');

    const [speakerResults, setSpeakerResults] = useState([]); 
    const [isLoadingAwards, setIsLoadingAwards] = useState(true); 
    const [awardsError, setAwardErrors] = useState(''); 

    useEffect(() => {
        const getIndividualAwards = async () => {
            try {
                const awardsResponse = await api.get('/api/admin/oral/individual-awards'); 
                setSpeakerResults(awardsResponse.data.individualAwards || []); 
            } catch (error){
                console.error('Individual awards error: ', error); 
                setAwardsError('Failed to load individual awards.'); 
            } finally {
                setIsLoadingAwards(false); 
            }
        }

        getIndividualAwards(); 
    }, []);

    const filteredSpeakerResults = speakerResults.filter((currentSpeaker) => {
        if (selectedLanguage === 'ALL'){
            return true; 
        }

        return currentSpeaker.speakerLanguage === selectedLanguage; 
    });
    
    const sortedSpeakerResults = [...filteredSpeakerResults].sort((firstSpeaker, secondSpeaker) => {
        return secondSpeaker.speakerAverage - firstSpeaker.speakerAverage; 
    });

    const formatScore = (scoreValue) => {
        if (scoreValue === null || scoreValue === undefined) return 'N/A'; 
        return Number.isInteger(scoreValue) ? scoreValue : scoreValue.toFixed(2); 
    }

    return (
        <div>
            <Card className='text-center mb-3'>
                <Card.Header as='h1' className='display-5 fw-bold'>Individual Awards</Card.Header>
            </Card>

            <div className='px-4 mb-3'>
                <Form.Group>
                    <Form.Label className='fw-bold'>Filter by Language</Form.Label>
                    <Form.Select value={selectedLanguage} onChange={(event) => setSelectedLanguage(event.target.value)}>
                        <option value='ALL'>All Languages</option>
                        <option value='EN'>English</option>
                        <option value='SPA'>Spanish</option>
                        <option value='POR'>Portuguese</option>
                    </Form.Select>
                </Form.Group>
            </div>

            <div className='px-4'>
                <Table striped bordered hover>
                    <thead>
                        <tr>
                            <th>Speaker ID</th>
                            <th>Speaker Name</th>
                            <th>University</th>
                            <th>Language</th>
                            <th>Preliminary Average</th>
                        </tr>
                    </thead>

                    <tbody>
                        {sortedSpeakerResults.map((currentSpeaker) => (
                            <tr key={currentSpeaker.speakerID}>
                                <td>{currentSpeaker.speakerID}</td>
                                <td>{currentSpeaker.speakerName}</td>
                                <td>{currentSpeaker.universityName}</td>
                                <td>{currentSpeaker.speakerLanguage}</td>
                                <td>{formatScore(currentSpeaker.speakerAverage)}</td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            </div>

            <div className='d-grid gap-3 px-4'>
                <Button onClick={() => navigate('/oral')}>Return to Oral Competition</Button>
                <Button variant='danger' onClick={() => navigate('/')}>Logout</Button>
            </div>

        </div>
    )

}

export default IndividualAwards; 