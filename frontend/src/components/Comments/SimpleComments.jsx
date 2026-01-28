import React, { useState } from 'react';

export function SimpleCommentsComp({ 
  initialComments = [], 
  user = null,
  maxHeight = '500px',
  allowReplies = true,
  onCommentSubmit = () => {}
}) {
  const [comments, setComments] = useState(initialComments);
  const [newComment, setNewComment] = useState('');
  const [replyTo, setReplyTo] = useState(null);
  const [replyText, setReplyText] = useState('');

  const handleSubmitComment = (e) => {
    e.preventDefault();
    
    if (!newComment.trim()) return;

    const comment = {
      id: Date.now(),
      user: user || {
        name: 'Usuario Anónimo',
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${Date.now()}`,
      },
      text: newComment.trim(),
      date: new Date(),
      likes: 0,
      replies: []
    };

    setComments([comment, ...comments]);
    setNewComment('');
    onCommentSubmit(comment);
  };

  const handleReply = (commentId) => {
    if (!replyText.trim()) return;

    const updatedComments = comments.map(comment => {
      if (comment.id === commentId) {
        return {
          ...comment,
          replies: [
            ...comment.replies,
            {
              id: Date.now(),
              user: user || {
                name: 'Usuario Anónimo',
                avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${Date.now() + 1}`,
              },
              text: replyText.trim(),
              date: new Date(),
            }
          ]
        };
      }
      return comment;
    });

    setComments(updatedComments);
    setReplyText('');
    setReplyTo(null);
  };

  const handleLike = (commentId) => {
    const updatedComments = comments.map(comment => {
      if (comment.id === commentId) {
        return { ...comment, likes: comment.likes + 1 };
      }
      return comment;
    });
    setComments(updatedComments);
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div style={{ maxWidth: '600px', maxHeight: "600px", margin: '0 auto', backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
      <div style={{ 
        borderBottom: '1px solid #eee', 
        paddingBottom: '15px', 
        marginBottom: '20px' 
      }}>
        <h3 style={{ margin: 0, color: '#333' }}>
          Comentarios <span style={{ color: '#666', fontSize: '14px' }}>({comments.length})</span>
        </h3>
      </div>

      {/* Formulario para nuevo comentario */}
      <div style={{ 
        backgroundColor: '#f8f9fa', 
        padding: '15px', 
        borderRadius: '8px',
        marginBottom: '20px'
      }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: '10px' }}>
          {user?.avatar && (
            <img 
              src={user.avatar} 
              alt={user.name} 
              style={{ 
                width: '40px', 
                height: '40px', 
                borderRadius: '50%', 
                marginRight: '10px' 
              }} 
            />
          )}
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>
              {user ? user.name : '¿Quién eres?'}
            </div>
            <form onSubmit={handleSubmitComment}>
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Escribe tu comentario..."
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '6px',
                  fontSize: '14px',
                  resize: 'vertical',
                  minHeight: '60px'
                }}
              />
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '10px' }}>
                <button
                  type="submit"
                  disabled={!newComment.trim()}
                  style={{
                    backgroundColor: !newComment.trim() ? '#ccc' : '#007bff',
                    color: 'white',
                    border: 'none',
                    padding: '8px 16px',
                    borderRadius: '6px',
                    cursor: !newComment.trim() ? 'not-allowed' : 'pointer',
                    fontSize: '14px'
                  }}
                >
                  Publicar
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Lista de comentarios */}
      <div style={{ maxHeight, overflowY: 'auto' }}>
        {comments.length === 0 ? (
          <div style={{ 
            textAlign: 'center', 
            padding: '40px', 
            color: '#666',
            border: '1px dashed #ddd',
            borderRadius: '8px'
          }}>
            <p style={{ margin: 0 }}>No hay comentarios aún. ¡Sé el primero en comentar!</p>
          </div>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} style={{ 
              padding: '15px', 
              borderBottom: '1px solid #eee',
              backgroundColor: '#fff'
            }}>
              <div style={{ display: 'flex' }}>
                <img 
                  src={comment.user.avatar} 
                  alt={comment.user.name} 
                  style={{ 
                    width: '40px', 
                    height: '40px', 
                    borderRadius: '50%', 
                    marginRight: '10px' 
                  }} 
                />
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                    <div>
                      <strong style={{ fontSize: '14px' }}>{comment.user.name}</strong>
                      <span style={{ 
                        fontSize: '12px', 
                        color: '#666', 
                        marginLeft: '10px' 
                      }}>
                        {formatDate(comment.date)}
                      </span>
                    </div>
                    <button
                      onClick={() => handleLike(comment.id)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#666',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        fontSize: '12px'
                      }}
                    >
                      👍 {comment.likes > 0 && <span style={{ marginLeft: '5px' }}>{comment.likes}</span>}
                    </button>
                  </div>
                  
                  <p style={{ 
                    margin: '8px 0', 
                    fontSize: '14px', 
                    lineHeight: '1.5',
                    color: '#333'
                  }}>
                    {comment.text}
                  </p>

                  {/* Respuestas */}
                  {allowReplies && (
                    <div style={{ marginTop: '10px' }}>
                      {replyTo === comment.id ? (
                        <div style={{ marginTop: '10px' }}>
                          <textarea
                            value={replyText}
                            onChange={(e) => setReplyText(e.target.value)}
                            placeholder="Escribe tu respuesta..."
                            style={{
                              width: '100%',
                              padding: '8px',
                              border: '1px solid #ddd',
                              borderRadius: '4px',
                              fontSize: '13px',
                              resize: 'vertical',
                              minHeight: '40px'
                            }}
                          />
                          <div style={{ display: 'flex', gap: '10px', marginTop: '8px' }}>
                            <button
                              onClick={() => handleReply(comment.id)}
                              disabled={!replyText.trim()}
                              style={{
                                backgroundColor: !replyText.trim() ? '#ccc' : '#28a745',
                                color: 'white',
                                border: 'none',
                                padding: '6px 12px',
                                borderRadius: '4px',
                                cursor: !replyText.trim() ? 'not-allowed' : 'pointer',
                                fontSize: '12px'
                              }}
                            >
                              Responder
                            </button>
                            <button
                              onClick={() => setReplyTo(null)}
                              style={{
                                backgroundColor: '#6c757d',
                                color: 'white',
                                border: 'none',
                                padding: '6px 12px',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                fontSize: '12px'
                              }}
                            >
                              Cancelar
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          onClick={() => setReplyTo(comment.id)}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#007bff',
                            cursor: 'pointer',
                            fontSize: '12px',
                            padding: 0
                          }}
                        >
                          Responder
                        </button>
                      )}

                      {/* Mostrar respuestas existentes */}
                      {comment.replies && comment.replies.length > 0 && (
                        <div style={{ marginTop: '15px', marginLeft: '20px' }}>
                          {comment.replies.map((reply) => (
                            <div key={reply.id} style={{ 
                              padding: '10px', 
                              backgroundColor: '#f8f9fa',
                              borderRadius: '6px',
                              marginBottom: '8px'
                            }}>
                              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '5px' }}>
                                <img 
                                  src={reply.user.avatar} 
                                  alt={reply.user.name} 
                                  style={{ 
                                    width: '24px', 
                                    height: '24px', 
                                    borderRadius: '50%', 
                                    marginRight: '8px' 
                                  }} 
                                />
                                <strong style={{ fontSize: '12px' }}>{reply.user.name}</strong>
                                <span style={{ fontSize: '11px', color: '#666', marginLeft: '8px' }}>
                                  {formatDate(reply.date)}
                                </span>
                              </div>
                              <p style={{ margin: 0, fontSize: '13px', color: '#444' }}>
                                {reply.text}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
